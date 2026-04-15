/**
 * Responsável pelo desenho do boneco da forca no canvas.
 */
class HangmanCanvas {
    constructor(canvasElement) {
        this.canvas = canvasElement;
        this.ctx = canvasElement.getContext('2d');
    }

    draw(errors) {
        const ctx = this.ctx;
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        ctx.strokeStyle = '#667eea';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';

        // Base
        ctx.beginPath();
        ctx.moveTo(20, 280);
        ctx.lineTo(180, 280);
        ctx.stroke();

        // Poste vertical
        ctx.beginPath();
        ctx.moveTo(50, 280);
        ctx.lineTo(50, 30);
        ctx.stroke();

        // Poste horizontal
        ctx.beginPath();
        ctx.moveTo(50, 30);
        ctx.lineTo(150, 30);
        ctx.stroke();

        // Corda
        ctx.beginPath();
        ctx.moveTo(150, 30);
        ctx.lineTo(150, 80);
        ctx.stroke();

        // Partes do corpo
        ctx.fillStyle = '#764ba2';
        ctx.strokeStyle = '#764ba2';

        if (errors > 0) {
            ctx.beginPath();
            ctx.arc(150, 100, 20, 0, Math.PI * 2);
            ctx.fill();
        }

        if (errors > 1) {
            ctx.beginPath();
            ctx.moveTo(150, 120);
            ctx.lineTo(150, 180);
            ctx.stroke();
        }

        if (errors > 2) {
            ctx.beginPath();
            ctx.moveTo(150, 140);
            ctx.lineTo(110, 150);
            ctx.stroke();
        }

        if (errors > 3) {
            ctx.beginPath();
            ctx.moveTo(150, 140);
            ctx.lineTo(190, 150);
            ctx.stroke();
        }

        if (errors > 4) {
            ctx.beginPath();
            ctx.moveTo(150, 180);
            ctx.lineTo(120, 230);
            ctx.stroke();
        }

        if (errors > 5) {
            ctx.beginPath();
            ctx.moveTo(150, 180);
            ctx.lineTo(180, 230);
            ctx.stroke();
        }
    }
}
