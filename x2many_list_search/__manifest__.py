# -*- coding: utf-8 -*-
{
    "name": "X2Many List Search",
    "version": "18.0.1.0.0",
    "category": "Extra Tools",
    "summary": "Search box with add-line button for One2many/Many2many list fields, across all pages",
    "description": """
Adds the `one2many_search` widget for x2many list fields.

* Search box above the list; non-matching rows are hidden.
* Search covers every record, not only the current page: all records are
  loaded while a term is typed, and the page size is restored when cleared.
* "Add Line" button stays reachable while a search term is active.

Usage: <field name="line_ids" widget="one2many_search"/>
    """,
    "author": "HeyImJonasDev",
    "depends": ["web"],
    "data": [],
    "assets": {
        "web.assets_backend": [
            "x2many_list_search/static/src/css/o2m_search.css",
            "x2many_list_search/static/src/fields/one2many_search.js",
            "x2many_list_search/static/src/fields/one2many_search.xml",
        ],
    },
    "images": ["static/description/banner.jpg"],
    "license": "LGPL-3",
    "installable": True,
    "auto_install": False,
    "application": False,
}
