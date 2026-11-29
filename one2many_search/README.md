# One2many Search (Odoo 18)

Widget `one2many_search` for x2many list fields.

- Search box filters rows across all pages (loads all records while a term is typed, restores page size when cleared).
- "Add Line" button stays available while searching.

```xml
<field name="line_ids" widget="one2many_search"/>
```

Depends only on `web`. Registers the same widget key as `one2many_search_widget`, so don't install both.
License: LGPL-3.
