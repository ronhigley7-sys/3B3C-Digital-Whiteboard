
/*
EPIC INTEGRATION ADAPTER
------------------------
This prototype runs fully with local demo data.

Replace the methods below with hospital-approved integration logic.
Recommended production pattern:
Epic -> hospital integration/API layer -> this app

Do NOT place Epic client secrets in browser JavaScript.
Authentication, FHIR calls, HL7 ingestion, audit logging and write-back
should occur in a secure server-side service controlled by your organization.
*/

window.EpicAdapter = {
  mode: "demo",

  async loadPatient(encounterId) {
    // Production example:
    // const res = await fetch(`/api/epic/encounter/${encodeURIComponent(encounterId)}`);
    // return await res.json();
    return null;
  },

  async loadUnit(unitId) {
    // Production example:
    // const res = await fetch(`/api/epic/unit/${encodeURIComponent(unitId)}`);
    // return await res.json();
    return null;
  },

  async writeBack(changeSet) {
    // Production example:
    // const res = await fetch('/api/epic/writeback', {
    //   method:'POST',
    //   headers:{'Content-Type':'application/json'},
    //   body:JSON.stringify(changeSet)
    // });
    // return await res.json();
    return {ok:true, mode:"demo", received:changeSet};
  }
};
