export function getCapabilityProfile() {
    
    const connection =
        navigator.connection ||
        navigator.webkitConnection ||
        navigator.mozConnection;
    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

   
    return {
        effectiveType: connection?.effectiveType ?? null, 
        downlink: connection?.downlink ?? null,    
        saveData: connection?.saveData === true,
        deviceMemory: navigator.deviceMemory ?? null,   
        hardwareConcurrency: navigator.hardwareConcurrency ?? null,  
        prefersReducedMotion: reducedMotion,
       
        prefersReducedData: window.matchMedia(
            '(prefers-reduced-data: reduce)'
        ).matches
    };
}

export function shouldUseLiteMode(profile) {
    const lowMemory =
        profile.deviceMemory !== null &&
        profile.deviceMemory <= 1;

    const fewCores =
        profile.hardwareConcurrency !== null &&
        profile.hardwareConcurrency <= 2;

    const slowConnection =
        ['slow-2g', '2g'].includes(profile.effectiveType);

    const dataSavingRequested =
        profile.saveData || profile.prefersReducedData;

    return (
        lowMemory ||
        fewCores ||
        slowConnection ||
        dataSavingRequested
    );
}
