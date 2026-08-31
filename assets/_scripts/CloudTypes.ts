/*uuid:ffe41d73-e8c0-460d-aed2-cb1d06485033,compressedUuid:ffe411z6MBGDa7Syx0GSFAz*/
export function createCloudSessionHint(e) {
    return {
        version: CloudSessionHintVersion,
        platform: e.platform,
        appId: e.appId,
        expiresAt: e.expiresAt
    };
}
export const CloudSessionHintKey = 'cloud_session_hint';
export const CloudSessionHintVersion = 1;
export const CloudSessionHintPreloginLeadMs = 6e4;
