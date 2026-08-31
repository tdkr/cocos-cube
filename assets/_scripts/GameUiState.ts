/*uuid:3b7135b3-f23b-4726-8f08-60577442a4f4,compressedUuid:3b713Wz8jtHJo8IYFd0QqT0*/
/*generateKey:*/
export class GameUiState {
    mode = 'playing';
    levelIndex = 1;
    startLevel(e) {
        this.levelIndex = Math.max(1, Math.floor(e));
        this.mode = 'playing';
    }
    complete() {
        return 'playing' === this.mode && ((this.mode = 'completed'), !0);
    }
    onStuck() {
        'playing' !== this.mode || (this.mode = 'revive');
        return this.mode;
    }
    acceptRevive() {
        return 'revive' === this.mode && ((this.mode = 'playing'), !0);
    }
    abandonRevive() {
        return 'revive' === this.mode && ((this.mode = 'failed'), !0);
    }
    resumePlaying() {
        this.mode = 'playing';
    }
}
