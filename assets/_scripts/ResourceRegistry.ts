/*uuid:d87d0c75-b4ba-4406-b0c1-d7265ab9f016,compressedUuid:d87d0x1tLpEBrDB1yZaufAW*/
/*generateKey:*/
export class ResourceRegistry {
    paths = new Map();
    register(e, t) {
        if (!t) {
            throw new Error('Missing resource path for key: ' + e);
        }
        this.paths.set(e, t);
    }
    get(e) {
        var t = this.paths.get(e);
        if (!t) {
            throw new Error('Missing resource key: ' + e);
        }
        return t;
    }
    has(e) {
        return this.paths.has(e);
    }
}
