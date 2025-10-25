import { MoralityStateManager, MoralityState, getMoralityColor, getMoralityLabel } from './moralityState.js';

class MoralityTable {
    private stateManager: MoralityStateManager;
    private tableContainer: HTMLElement;
    private totalValueElement: HTMLElement;
    private moralityStatusElement: HTMLElement;
    private resetButton: HTMLElement;
    private entries: string[] = [
        'Good Deed',
        'Evil Act',
        'Heroic Action',
        'Villainous Scheme',
        'Selfless Sacrifice',
        'Selfish Betrayal'
    ];

    constructor() {
        this.stateManager = MoralityStateManager.getInstance();
        this.tableContainer = document.getElementById('moralityTable')!;
        this.totalValueElement = document.getElementById('totalValue')!;
        this.moralityStatusElement = document.getElementById('moralityStatus')!;
        this.resetButton = document.getElementById('resetButton')!;

        this.renderTable();
        this.updateDisplay();
        this.setupResetButton();

        // Subscribe to changes from other windows
        this.stateManager.subscribe(() => {
            this.updateDisplay();
            this.updateInputs();
        });
    }

    private renderTable(): void {
        const state = this.stateManager.getState();

        this.tableContainer.innerHTML = '';

        this.entries.forEach((entry) => {
            const row = document.createElement('div');
            row.className = 'morality-row';

            const label = document.createElement('div');
            label.className = 'morality-label';
            label.textContent = entry;

            const input = document.createElement('input');
            input.type = 'number';
            input.className = 'morality-input';
            input.value = (state.entries[entry] || 0).toString();
            input.step = '5';
            input.dataset.entry = entry;

            input.addEventListener('input', (e) => {
                this.handleInputChange(entry, (e.target as HTMLInputElement).value);
            });

            row.appendChild(label);
            row.appendChild(input);
            this.tableContainer.appendChild(row);
        });
    }

    private handleInputChange(entry: string, value: string): void {
        const numValue = parseInt(value) || 0;
        const state = this.stateManager.getState();

        state.entries[entry] = numValue;
        state.total = Object.values(state.entries).reduce((sum, val) => sum + val, 0);

        this.stateManager.setState(state);
        this.updateDisplay();
    }

    private updateDisplay(): void {
        const state = this.stateManager.getState();
        const label = getMoralityLabel(state.total);
        const color = getMoralityColor(state.total);

        this.totalValueElement.textContent = state.total.toString();
        this.totalValueElement.style.color = color;
        this.moralityStatusElement.textContent = label;
        this.moralityStatusElement.style.color = color;
    }

    private updateInputs(): void {
        const state = this.stateManager.getState();
        const inputs = this.tableContainer.querySelectorAll('input');

        inputs.forEach((input) => {
            const entry = (input as HTMLInputElement).dataset.entry;
            if (entry) {
                (input as HTMLInputElement).value = (state.entries[entry] || 0).toString();
            }
        });
    }

    private setupResetButton(): void {
        this.resetButton.addEventListener('click', () => {
            if (confirm('Are you sure you want to reset all morality values?')) {
                const state: MoralityState = {
                    total: 0,
                    entries: {},
                    lastUpdate: Date.now()
                };
                this.stateManager.setState(state);
                this.updateDisplay();
                this.updateInputs();
            }
        });
    }
}

// Initialize table when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => new MoralityTable());
} else {
    new MoralityTable();
}
