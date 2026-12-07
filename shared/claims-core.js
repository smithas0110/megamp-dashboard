(function (root) {
  'use strict';

  var CLAIM_STATUSES = ['New', 'Inspection', 'Approved', 'Rejected'];

  var WORKFLOW_TRANSITIONS = {
    New: ['Inspection'],
    Inspection: ['Approved', 'Rejected'],
    Approved: [],
    Rejected: [],
  };

  var SAMPLE_CLAIMS = [
    {
      claimNo: 'WC-1001',
      serial: 'MB12-240518-0042',
      model: 'MB-12V-100Ah',
      city: 'Mysuru',
      date: '2026-11-28',
      status: 'Inspection',
    },
    {
      claimNo: 'WC-1002',
      serial: 'MV12-240914-0108',
      model: 'MV12150TT',
      city: 'Bengaluru',
      date: '2026-11-29',
      status: 'New',
    },
    {
      claimNo: 'WC-1003',
      serial: 'MS12-240322-0215',
      model: 'MS12150TT',
      city: 'Chamarajanagar',
      date: '2026-11-25',
      status: 'Approved',
    },
    {
      claimNo: 'WC-1004',
      serial: 'MV12-241102-0074',
      model: 'MV12200TT',
      city: 'Hosur',
      date: '2026-12-01',
      status: 'New',
    },
    {
      claimNo: 'WC-1005',
      serial: 'MB12-231209-0319',
      model: 'MV12100TT',
      city: 'Kolar',
      date: '2026-11-21',
      status: 'Rejected',
    },
    {
      claimNo: 'WC-1006',
      serial: 'MS12-240711-0163',
      model: 'MS12200TT',
      city: 'Mandya',
      date: '2026-11-26',
      status: 'Inspection',
    },
    {
      claimNo: 'WC-1007',
      serial: 'MV12-240819-0091',
      model: 'MV12180TT',
      city: 'Hubballi',
      date: '2026-11-18',
      status: 'Approved',
    },
    {
      claimNo: 'WC-1008',
      serial: 'VA12-250105-0427',
      model: 'MVAT100',
      city: 'Mangaluru',
      date: '2026-12-03',
      status: 'New',
    },
    {
      claimNo: 'WC-1009',
      serial: 'MV12-240627-0194',
      model: 'MV12120TT',
      city: 'Tumakuru',
      date: '2026-11-24',
      status: 'Inspection',
    },
    {
      claimNo: 'WC-1010',
      serial: 'MS12-240415-0288',
      model: 'MS12100TT',
      city: 'Shivamogga',
      date: '2026-11-15',
      status: 'Approved',
    },
    {
      claimNo: 'WC-1011',
      serial: 'MV12-240208-0351',
      model: 'MV12250TT',
      city: 'Coimbatore',
      date: '2026-11-19',
      status: 'Rejected',
    },
    {
      claimNo: 'WC-1012',
      serial: 'MB12-241021-0136',
      model: 'MB-12V-100Ah',
      city: 'Salem',
      date: '2026-12-02',
      status: 'New',
    },
    {
      claimNo: 'WC-1013',
      serial: 'MV12-240730-0240',
      model: 'MV12200TT',
      city: 'Belagavi',
      date: '2026-11-27',
      status: 'Inspection',
    },
    {
      claimNo: 'WC-1014',
      serial: 'VA12-240903-0375',
      model: 'MVAT90',
      city: 'Hassan',
      date: '2026-11-14',
      status: 'Rejected',
    },
    {
      claimNo: 'WC-1015',
      serial: 'MS12-240529-0112',
      model: 'MS12150TT',
      city: 'Davanagere',
      date: '2026-11-20',
      status: 'Approved',
    },
  ];

  function cloneSampleClaims() {
    return SAMPLE_CLAIMS.map(function (claim) {
      return {
        claimNo: claim.claimNo,
        serial: claim.serial,
        model: claim.model,
        city: claim.city,
        date: claim.date,
        status: claim.status,
      };
    });
  }

  function isValidClaimStatus(status) {
    return CLAIM_STATUSES.indexOf(status) !== -1;
  }

  function getAllowedNextStatuses(status) {
    return (WORKFLOW_TRANSITIONS[status] || []).slice();
  }

  function isTerminalStatus(status) {
    return getAllowedNextStatuses(status).length === 0;
  }

  function canTransitionStatus(currentStatus, nextStatus) {
    return getAllowedNextStatuses(currentStatus).indexOf(nextStatus) !== -1;
  }

  function requiresConfirmation(nextStatus) {
    return nextStatus === 'Approved' || nextStatus === 'Rejected';
  }

  function transitionClaimStatus(claims, claimNo, nextStatus) {
    var updated = false;
    var nextClaims = claims.map(function (claim) {
      if (claim.claimNo !== claimNo) {
        return claim;
      }
      if (!canTransitionStatus(claim.status, nextStatus)) {
        return claim;
      }
      updated = true;
      return {
        claimNo: claim.claimNo,
        serial: claim.serial,
        model: claim.model,
        city: claim.city,
        date: claim.date,
        status: nextStatus,
      };
    });

    return {
      claims: nextClaims,
      updated: updated,
    };
  }

  function calculateClaimCounts(claims) {
    var counts = {
      total: 0,
      New: 0,
      Inspection: 0,
      Approved: 0,
      Rejected: 0,
    };

    for (var i = 0; i < claims.length; i += 1) {
      var claim = claims[i];
      counts.total += 1;
      if (isValidClaimStatus(claim.status)) {
        counts[claim.status] += 1;
      }
    }

    return counts;
  }

  function filterClaims(claims, searchQuery, statusFilter) {
    var normalizedQuery = (searchQuery || '').trim().toLowerCase();
    var activeStatus = statusFilter || 'All';

    return claims.filter(function (claim) {
      var matchesStatus = activeStatus === 'All' || claim.status === activeStatus;
      if (!matchesStatus) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      var claimNoMatch = claim.claimNo.toLowerCase().indexOf(normalizedQuery) !== -1;
      var serialMatch = claim.serial.toLowerCase().indexOf(normalizedQuery) !== -1;
      return claimNoMatch || serialMatch;
    });
  }

  function isValidClaimRecord(item) {
    if (!item || typeof item !== 'object') {
      return false;
    }
    return (
      typeof item.claimNo === 'string' &&
      item.claimNo.trim().length > 0 &&
      typeof item.serial === 'string' &&
      item.serial.trim().length > 0 &&
      typeof item.model === 'string' &&
      item.model.trim().length > 0 &&
      typeof item.city === 'string' &&
      item.city.trim().length > 0 &&
      typeof item.date === 'string' &&
      item.date.trim().length > 0 &&
      isValidClaimStatus(item.status)
    );
  }

  function validateClaimsArray(data) {
    if (!Array.isArray(data) || data.length === 0) {
      return false;
    }
    var seenClaims = {};
    var seenSerials = {};
    for (var i = 0; i < data.length; i += 1) {
      var record = data[i];
      if (!isValidClaimRecord(record)) {
        return false;
      }
      if (seenClaims[record.claimNo] || seenSerials[record.serial]) {
        return false;
      }
      seenClaims[record.claimNo] = true;
      seenSerials[record.serial] = true;
    }
    return true;
  }

  root.__MEGAMP_CLAIMS_CORE__ = {
    CLAIM_STATUSES: CLAIM_STATUSES,
    WORKFLOW_TRANSITIONS: WORKFLOW_TRANSITIONS,
    SAMPLE_CLAIMS: SAMPLE_CLAIMS,
    cloneSampleClaims: cloneSampleClaims,
    isValidClaimStatus: isValidClaimStatus,
    getAllowedNextStatuses: getAllowedNextStatuses,
    isTerminalStatus: isTerminalStatus,
    canTransitionStatus: canTransitionStatus,
    requiresConfirmation: requiresConfirmation,
    transitionClaimStatus: transitionClaimStatus,
    calculateClaimCounts: calculateClaimCounts,
    filterClaims: filterClaims,
    isValidClaimRecord: isValidClaimRecord,
    validateClaimsArray: validateClaimsArray,
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
