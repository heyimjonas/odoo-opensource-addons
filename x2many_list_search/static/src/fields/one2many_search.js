/** @odoo-module **/

import { onPatched, useRef } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { X2ManyField, x2ManyField } from "@web/views/fields/x2many/x2many_field";

/**
 * x2many list field with a text filter.
 *
 * Rows that don't contain the typed text are hidden. While a term is active the
 * whole relation is loaded into the list so matches on other pages are found;
 * the previous page size is restored when the box is emptied.
 */
export class One2ManySearchField extends X2ManyField {
    static template = "x2many_list_search.Field";

    setup() {
        super.setup(...arguments);
        this.inputRef = useRef("searchInput");
        this.term = "";
        this.savedLimit = null;
        onPatched(() => this._filterRows());
    }

    get _fieldRoot() {
        const input = this.inputRef.el;
        return input && input.closest(".o_field_widget");
    }

    _filterRows() {
        const root = this._fieldRoot;
        if (!root) {
            return;
        }
        for (const row of root.querySelectorAll(".o_list_table tbody tr")) {
            const hit = !this.term || row.textContent.toLowerCase().includes(this.term);
            row.style.display = hit ? "" : "none";
        }
    }

    async onSearchInput(ev) {
        this.term = ev.currentTarget.value.trim().toLowerCase();
        const list = this.list;
        if (this.term && this.savedLimit === null && list.count > list.limit) {
            this.savedLimit = list.limit;
            await list.load({ offset: 0, limit: list.count });
        } else if (!this.term && this.savedLimit !== null) {
            const limit = this.savedLimit;
            this.savedLimit = null;
            await list.load({ offset: 0, limit });
        }
        this._filterRows();
    }
}

registry.category("fields").add("one2many_search", {
    ...x2ManyField,
    component: One2ManySearchField,
});
