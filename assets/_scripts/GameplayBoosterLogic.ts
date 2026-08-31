/*uuid:9c2f0c64-c02d-4ce6-a6fb-fad6fb4ad408,compressedUuid:9c2f0xkwC1M5qb7+tb7StQI*/
export function findVacuumTargets(e, t) {
    return e.filter(function (e) {
        return 'Voxel' === e.kind && e.colorType === t && e.visible && !e.destroyed;
    });
}
export function isVacuumTargetSelectable(e, t) {
    return (
        'Voxel' === e.kind &&
        e.visible &&
        !e.destroyed &&
        e.positions.some(function (e) {
            var i;
            return !(null != (i = t.getCell(e)) && i.blocked);
        })
    );
}
