/*
Supabase shared-data adapter for the 3B/3C Digital Whiteboard.
Keeps the existing WhiteboardSync interface used by app.js.
*/

window.WhiteboardSync = {
  client: null,
  online: false,
  channel: null,
  pollTimer: null,

  configured() {
    const c = window.WHITEBOARD_SUPABASE || {};
    return !!(
      c.url &&
      c.anonKey &&
      !c.url.includes("PASTE_YOUR") &&
      !c.anonKey.includes("PASTE_YOUR")
    );
  },

  init() {
    if (this.client || !this.configured()) return !!this.client;
    this.client = window.supabase.createClient(
      window.WHITEBOARD_SUPABASE.url,
      window.WHITEBOARD_SUPABASE.anonKey,
      {
        auth: { persistSession: false, autoRefreshToken: true, detectSessionInUrl: false },
        realtime: { params: { eventsPerSecond: 10 } }
      }
    );
    return true;
  },

  async health() {
    try {
      if (!this.init()) { this.online = false; return false; }
      const { data: authData } = await this.client.auth.getSession();
      if (!authData?.session) { this.online = false; return false; }
      const { error } = await this.client
        .from("whiteboard_units")
        .select("unit_id")
        .eq("unit_id", window.WHITEBOARD_SUPABASE.unitId)
        .limit(1);
      this.online = !error;
    } catch (e) {
      console.warn("Supabase health check failed", e);
      this.online = false;
    }
    return this.online;
  },

  async load() {
    if (!await this.health()) return null;

    const unitId = window.WHITEBOARD_SUPABASE.unitId;

    const [{ data: unit, error: unitError }, { data: rows, error: patientError }] =
      await Promise.all([
        this.client
          .from("whiteboard_units")
          .select("*")
          .eq("unit_id", unitId)
          .single(),
        this.client
          .from("whiteboard_patients")
          .select("patient_key, room, data, updated_at")
          .eq("unit_id", unitId)
          .order("room", { ascending: true })
      ]);

    if (unitError || patientError) {
      console.warn("Supabase load failed", unitError || patientError);
      return null;
    }

    return {
      unit: {
        name: unit.display_name || "3B/3C Stroke Telemetry Unit",
        capacity: unit.capacity || 24
      },
      patients: (rows || []).map(r => r.data),
      serverTime: new Date().toISOString()
    };
  },

  async savePatient(patient) {
    if (!await this.health()) return { ok:false, offline:true };
    if (!window.WhiteboardAuth?.canEdit()) return { ok:false, error:"Editor role required" };

    const payload = {
      unit_id: window.WHITEBOARD_SUPABASE.unitId,
      patient_key: patient.id,
      room: patient.room,
      data: patient
    };

    const { error } = await this.client
      .from("whiteboard_patients")
      .upsert(payload, { onConflict: "unit_id,patient_key" });

    if (error) {
      console.warn("Patient save failed", error);
      return { ok:false, error:error.message };
    }
    return { ok:true, mode:"supabase" };
  },

  async addRoom(room) {
    if (!await this.health()) return { ok:false, offline:true };
    if (!window.WhiteboardAuth?.isAdmin()) return { ok:false, error:"Admin role required" };
    const cleanRoom = String(room || "").trim().toUpperCase();
    const { error } = await this.client.rpc("add_whiteboard_room", {
      p_unit_id: window.WHITEBOARD_SUPABASE.unitId,
      p_room: cleanRoom
    });
    if (error) return { ok:false, error:error.message };
    return { ok:true, room:cleanRoom };
  },

  async removeRoom(room) {
    if (!await this.health()) return { ok:false, offline:true };
    if (!window.WhiteboardAuth?.isAdmin()) return { ok:false, error:"Admin role required" };
    const cleanRoom = String(room || "").trim().toUpperCase();
    const { error } = await this.client.rpc("remove_whiteboard_room", {
      p_unit_id: window.WHITEBOARD_SUPABASE.unitId,
      p_room: cleanRoom
    });
    if (error) return { ok:false, error:error.message };
    return { ok:true, room:cleanRoom };
  },

  async writeAudit(action, patientKey, actor, detail={}) {
    if (!this.client || !window.WhiteboardAuth?.isAuthenticated()) return;
    const safeDetail = Object.assign({}, detail || {});
    if (patientKey) safeDetail.patient_key = patientKey;
    const { error } = await this.client.rpc("log_whiteboard_event", {
      p_unit_id: window.WHITEBOARD_SUPABASE.unitId,
      p_action: action,
      p_detail: safeDetail
    });
    if (error) console.warn("Audit event failed", error);
  },

  async reset() {
    if (!await this.health()) return { ok:false, offline:true };
    if (!window.WhiteboardAuth?.isAdmin()) return { ok:false, error:"Admin role required" };
    const { error } = await this.client.rpc("reset_whiteboard_demo", {
      p_unit_id: window.WHITEBOARD_SUPABASE.unitId
    });
    if (error) { console.warn("Demo reset failed", error); return { ok:false, error:error.message }; }
    return { ok:true };
  },

  startPolling(callback, ms=5000) {
    clearInterval(this.pollTimer);

    // Realtime subscription
    if (this.init()) {
      if (this.channel) this.client.removeChannel(this.channel);
      this.channel = this.client
        .channel("whiteboard-" + window.WHITEBOARD_SUPABASE.unitId)
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "whiteboard_patients",
            filter: "unit_id=eq." + window.WHITEBOARD_SUPABASE.unitId
          },
          async () => {
            const data = await this.load();
            if (data) callback(data);
          }
        )
        .subscribe();
    }

    // Polling remains as a backup.
    this.pollTimer = setInterval(async () => {
      const data = await this.load();
      if (data) callback(data);
    }, ms);
  },

  stop() {
    clearInterval(this.pollTimer);
    this.pollTimer = null;
    if (this.client && this.channel) this.client.removeChannel(this.channel);
    this.channel = null;
    this.online = false;
  }
};
