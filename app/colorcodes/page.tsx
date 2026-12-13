"use client";

import { useMemo, useState } from "react";

type Color = {
    name: string;
    hex: string;
    variable: string;
    role: string;
    uses: string[];
    category: string;
};

type ColorGroup = {
    title: string;
    subtitle: string;
    colors: Color[];
};

const groups: ColorGroup[] = [
    {
        title: "Brand & identity",
        subtitle: "The recognizable restaurant personality. Use these sparingly and consistently.",
        colors: [
            { category: "Brand", name: "Terracotta", hex: "#B9472F", variable: "--brand-primary", role: "Primary brand", uses: ["Main CTA buttons", "Active navigation item", "Important links", "Selected tabs"] },
            { category: "Brand", name: "Deep Terracotta", hex: "#963923", variable: "--brand-hover", role: "Interaction state", uses: ["Button hover", "Pressed button state", "Active icon on pale surface"] },
            { category: "Brand", name: "Pale Terracotta", hex: "#F8E9E4", variable: "--brand-subtle", role: "Brand tint", uses: ["Selected menu item background", "Soft promotional panels", "Subtle active states"] },
            { category: "Brand", name: "Saffron", hex: "#D99A35", variable: "--brand-accent", role: "Warm accent", uses: ["Offer highlights", "Featured labels", "Small decorative accents"] },
            { category: "Brand", name: "Pale Saffron", hex: "#FBF2DF", variable: "--brand-accent-subtle", role: "Accent tint", uses: ["Offer card background", "Announcement panels", "Subtle highlight areas"] },
            { category: "Brand", name: "Dark Cocoa", hex: "#493126", variable: "--brand-deep", role: "Supporting brand shade", uses: ["Footer background", "Editorial headings", "Premium section accents"] },
        ],
    },
    {
        title: "Neutrals & surfaces",
        subtitle: "Most of your interface should use these. They keep the app calm and readable.",
        colors: [
            { category: "Neutral", name: "Warm Canvas", hex: "#F7F5F0", variable: "--background", role: "Page background", uses: ["App page background", "Customer menu background", "Dashboard workspace"] },
            { category: "Neutral", name: "Pure White", hex: "#FFFFFF", variable: "--surface", role: "Primary surface", uses: ["Cards", "Dialogs and modals", "Menu item panels", "Form controls"] },
            { category: "Neutral", name: "Warm Surface", hex: "#F1EEE7", variable: "--surface-muted", role: "Secondary surface", uses: ["Sidebar background", "Table header background", "Input hover background"] },
            { category: "Neutral", name: "Soft Stone", hex: "#EAE5DC", variable: "--surface-raised", role: "Raised / subtle surface", uses: ["Skeleton loaders", "Disabled panels", "Image placeholders"] },
            { category: "Neutral", name: "Charcoal", hex: "#24221F", variable: "--text-primary", role: "Primary text", uses: ["Page titles", "Body copy", "Prices and totals", "Primary navigation text"] },
            { category: "Neutral", name: "Muted Taupe", hex: "#77736C", variable: "--text-secondary", role: "Secondary text", uses: ["Descriptions", "Helper text", "Timestamps", "Unselected navigation"] },
            { category: "Neutral", name: "Subtle Taupe", hex: "#A6A096", variable: "--text-tertiary", role: "Tertiary text", uses: ["Placeholders", "Metadata", "Low-emphasis labels"] },
            { category: "Neutral", name: "Border", hex: "#E5E0D7", variable: "--border", role: "Default border", uses: ["Card outlines", "Input borders", "Dividers", "Table row separators"] },
            { category: "Neutral", name: "Strong Border", hex: "#CFC8BC", variable: "--border-strong", role: "Emphasized border", uses: ["Focused input outline", "Selected card border", "Table column separators"] },
            { category: "Neutral", name: "Overlay", hex: "#24221F", variable: "--overlay", role: "Scrim / overlay", uses: ["Modal backdrop", "Drawer backdrop", "Image lightbox backdrop; apply with transparency"] },
        ],
    },
    {
        title: "Feedback & status",
        subtitle: "Reserve these meanings everywhere: customer order tracking, payments and admin operations.",
        colors: [
            { category: "Status", name: "Success", hex: "#27845B", variable: "--success", role: "Positive state", uses: ["Payment successful", "Order delivered", "Table available", "Action completed"] },
            { category: "Status", name: "Success Tint", hex: "#E6F3EC", variable: "--success-soft", role: "Positive background", uses: ["Success alert background", "Paid badge background", "Available table tint"] },
            { category: "Status", name: "Success Deep", hex: "#176342", variable: "--success-strong", role: "Positive text", uses: ["Text inside success badges", "Success icon on pale green"] },
            { category: "Status", name: "Warning", hex: "#B87916", variable: "--warning", role: "Attention state", uses: ["Order pending", "Payment awaiting confirmation", "Table cleaning", "Low-stock warning"] },
            { category: "Status", name: "Warning Tint", hex: "#FBF1DC", variable: "--warning-soft", role: "Attention background", uses: ["Pending badge background", "Warning alert background", "Cleaning table tint"] },
            { category: "Status", name: "Warning Deep", hex: "#80500B", variable: "--warning-strong", role: "Attention text", uses: ["Text inside warning badges", "Warning icon on pale yellow"] },
            { category: "Status", name: "Danger", hex: "#C43D3D", variable: "--danger", role: "Error / destructive state", uses: ["Payment failed", "Cancelled order", "Delete action", "Validation error"] },
            { category: "Status", name: "Danger Tint", hex: "#F9E7E7", variable: "--danger-soft", role: "Error background", uses: ["Error alert background", "Failed payment badge", "Invalid input background"] },
            { category: "Status", name: "Danger Deep", hex: "#922D2D", variable: "--danger-strong", role: "Error text", uses: ["Text inside error badges", "Error icon on pale red"] },
            { category: "Status", name: "Information", hex: "#3476A8", variable: "--info", role: "Informational state", uses: ["Order updates", "Reservation details", "Help messages", "Neutral notifications"] },
            { category: "Status", name: "Information Tint", hex: "#E8F1F8", variable: "--info-soft", role: "Information background", uses: ["Info alert background", "Reserved table tint", "New feature announcement"] },
            { category: "Status", name: "Information Deep", hex: "#245477", variable: "--info-strong", role: "Information text", uses: ["Text inside info badges", "Info icon on pale blue"] },
        ],
    },
    {
        title: "Food & menu categories",
        subtitle: "Optional category accents. Use for small labels, icons or filters—not large blocks of text.",
        colors: [
            { category: "Food", name: "Vegetarian Green", hex: "#3D8B55", variable: "--food-vegetarian", role: "Vegetarian marker", uses: ["Veg item indicator", "Vegetarian filter icon", "Veg category chip"] },
            { category: "Food", name: "Non-Veg Red", hex: "#B9413E", variable: "--food-nonveg", role: "Non-vegetarian marker", uses: ["Non-veg item indicator", "Non-veg filter icon", "Non-veg category chip"] },
            { category: "Food", name: "Vegan Teal", hex: "#287C78", variable: "--food-vegan", role: "Vegan marker", uses: ["Vegan item indicator", "Vegan dietary filter"] },
            { category: "Food", name: "Spicy Orange", hex: "#D66A2C", variable: "--food-spicy", role: "Spice indicator", uses: ["Spicy level icon", "Hot item label", "Spice filter"] },
            { category: "Food", name: "Chef Special Purple", hex: "#7656A5", variable: "--food-special", role: "Featured dish marker", uses: ["Chef special badge", "Signature dish tag", "Featured menu filter"] },
            { category: "Food", name: "Seafood Blue", hex: "#397FA3", variable: "--food-seafood", role: "Menu category accent", uses: ["Seafood category icon", "Seafood filter chip"] },
        ],
    },
    {
        title: "Photography-inspired accents",
        subtitle: "Warm tones lifted straight from your food photography and hero banners — great for seasonal promos, editorial sections and dish category icons.",
        colors: [
            { category: "Accent", name: "Sunset Orange", hex: "#E8792F", variable: "--accent-sunset", role: "Secondary CTA", uses: ["Add to cart buttons", "Quantity steppers", "Secondary call-to-action"] },
            { category: "Accent", name: "Golden Crust", hex: "#E0A530", variable: "--accent-golden", role: "Warm highlight", uses: ["Bakery & fries category icon", "Golden banner accents", "Highlight underline"] },
            { category: "Accent", name: "Tomato Red", hex: "#C13B2E", variable: "--accent-tomato", role: "Food accent", uses: ["Soup & sauce category tag", "Spicy badge alternative", "Promo ribbon"] },
            { category: "Accent", name: "Basil Green", hex: "#4C7A3D", variable: "--accent-basil", role: "Fresh / herb accent", uses: ["Fresh ingredients badge", "Salad category icon", "Eco / sustainability tag"] },
            { category: "Accent", name: "Cheese Yellow", hex: "#E8B84B", variable: "--accent-cheese", role: "Dairy accent", uses: ["Pizza & cheese category icon", "Warm card highlight"] },
            { category: "Accent", name: "Caramel", hex: "#A6652D", variable: "--accent-caramel", role: "Dessert accent", uses: ["Dessert category icon", "Coffee menu accent"] },
            { category: "Accent", name: "Espresso", hex: "#3B2A1E", variable: "--accent-espresso", role: "Deep accent", uses: ["Dark hero overlays", "Coffee category icon", "Premium packaging accent"] },
            { category: "Accent", name: "Warm Cream", hex: "#FDF6EC", variable: "--accent-cream", role: "Soft accent surface", uses: ["Promo card background", "Receipt / invoice background", "Light hero panel"] },
        ],
    },
    {
        title: "Brand tonal scale",
        subtitle: "A full 50–900 ramp of the two primary brand hues, for charts, gradients and any state that needs more than one step of a color.",
        colors: [
            { category: "Scale", name: "Terracotta 50", hex: "#FBEEEA", variable: "--terracotta-50", role: "Lightest tint", uses: ["Chart area fill", "Hover background on white"] },
            { category: "Scale", name: "Terracotta 100", hex: "#F3D6CC", variable: "--terracotta-100", role: "Very light", uses: ["Badge background", "Table row highlight"] },
            { category: "Scale", name: "Terracotta 300", hex: "#DD9682", variable: "--terracotta-300", role: "Light", uses: ["Chart secondary series", "Disabled button fill"] },
            { category: "Scale", name: "Terracotta 500", hex: "#B9472F", variable: "--terracotta-500", role: "Base (same as primary)", uses: ["Primary actions", "Chart main series"] },
            { category: "Scale", name: "Terracotta 700", hex: "#7E2F1F", variable: "--terracotta-700", role: "Dark", uses: ["Pressed state", "Dark-mode accent"] },
            { category: "Scale", name: "Terracotta 900", hex: "#431A11", variable: "--terracotta-900", role: "Darkest", uses: ["High-contrast text on tint", "Deep gradient stop"] },
            { category: "Scale", name: "Saffron 50", hex: "#FDF3E3", variable: "--saffron-50", role: "Lightest tint", uses: ["Promo background", "Chart area fill"] },
            { category: "Scale", name: "Saffron 300", hex: "#E7C077", variable: "--saffron-300", role: "Light", uses: ["Chart secondary series", "Badge background"] },
            { category: "Scale", name: "Saffron 500", hex: "#D99A35", variable: "--saffron-500", role: "Base (same as accent)", uses: ["Accent highlights", "Chart main series"] },
            { category: "Scale", name: "Saffron 700", hex: "#9C6E1F", variable: "--saffron-700", role: "Dark", uses: ["Pressed accent state", "Text on pale saffron"] },
            { category: "Scale", name: "Saffron 900", hex: "#523A10", variable: "--saffron-900", role: "Darkest", uses: ["High-contrast text on tint", "Deep gradient stop"] },
        ],
    },
    {
        title: "Ordering & operations",
        subtitle: "Operational accents for kitchen tickets, order progress and table states.",
        colors: [
            { category: "Operations", name: "Order Received", hex: "#64748B", variable: "--order-received", role: "New order", uses: ["New order badge", "Incoming kitchen ticket", "Order timeline first step"] },
            { category: "Operations", name: "Preparing", hex: "#D97706", variable: "--order-preparing", role: "In preparation", uses: ["Preparing order badge", "Kitchen queue indicator", "Preparation timeline step"] },
            { category: "Operations", name: "Ready", hex: "#27845B", variable: "--order-ready", role: "Ready to serve", uses: ["Ready order badge", "Pickup notification", "Ready timeline step"] },
            { category: "Operations", name: "Served", hex: "#3476A8", variable: "--order-served", role: "Served state", uses: ["Served order badge", "Completed service timeline"] },
            { category: "Operations", name: "Table Available", hex: "#27845B", variable: "--table-available", role: "Available table", uses: ["Floor plan table marker", "Available table status label"] },
            { category: "Operations", name: "Table Occupied", hex: "#B9472F", variable: "--table-occupied", role: "Occupied table", uses: ["Occupied table marker", "Active dining session label"] },
            { category: "Operations", name: "Table Reserved", hex: "#3476A8", variable: "--table-reserved", role: "Reserved table", uses: ["Reserved table marker", "Upcoming reservation label"] },
            { category: "Operations", name: "Table Cleaning", hex: "#B87916", variable: "--table-cleaning", role: "Cleaning table", uses: ["Cleaning table marker", "Needs-reset status label"] },
        ],
    },
    {
        title: "Payments & finance",
        subtitle: "Use clear status colors, but keep money values and totals highly readable.",
        colors: [
            { category: "Finance", name: "Paid", hex: "#27845B", variable: "--payment-paid", role: "Payment complete", uses: ["Paid badge", "Successful transaction icon", "Settled invoice status"] },
            { category: "Finance", name: "Pending Payment", hex: "#B87916", variable: "--payment-pending", role: "Awaiting payment", uses: ["Payment pending badge", "Awaiting confirmation label"] },
            { category: "Finance", name: "Refunded", hex: "#3476A8", variable: "--payment-refunded", role: "Refund processed", uses: ["Refunded badge", "Refund transaction status"] },
            { category: "Finance", name: "Payment Failed", hex: "#C43D3D", variable: "--payment-failed", role: "Payment unsuccessful", uses: ["Failed payment badge", "Retry payment warning"] },
            { category: "Finance", name: "Revenue Accent", hex: "#397C68", variable: "--finance-revenue", role: "Positive metric accent", uses: ["Revenue chart series", "Sales growth indicator"] },
            { category: "Finance", name: "Expense Accent", hex: "#B76A55", variable: "--finance-expense", role: "Expense metric accent", uses: ["Expense chart series", "Cost breakdown indicator"] },
        ],
    },
];

function hexToRgb(hex: string) {
    const value = hex.replace("#", "");
    const number = Number.parseInt(value, 16);
    return `${(number >> 16) & 255}, ${(number >> 8) & 255}, ${number & 255}`;
}

function buildCss() {
    return `:root {\n${groups.flatMap((group) => [
        `  /* ${group.title} */`,
        ...group.colors.map((color) => `  ${color.variable}: ${color.hex};`),
        "",
    ]).join("\n")}}`;
}

export default function ColorPalettePage() {
    const [query, setQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");
    const [toast, setToast] = useState("");

    const categories = ["All", ...groups.map((group) => group.title)];
    const filteredGroups = useMemo(() => {
        const normalized = query.trim().toLowerCase();
        return groups
            .filter((group) => activeCategory === "All" || group.title === activeCategory)
            .map((group) => ({
                ...group,
                colors: group.colors.filter((color) => {
                    const searchable = [color.name, color.hex, color.variable, color.role, color.uses.join(" "), group.title].join(" ").toLowerCase();
                    return !normalized || searchable.includes(normalized);
                }),
            }))
            .filter((group) => group.colors.length > 0);
    }, [query, activeCategory]);

    async function copy(value: string, label: string) {
        try {
            await navigator.clipboard.writeText(value);
            setToast(`${label} copied`);
        } catch {
            setToast("Clipboard unavailable. Copy manually.");
        }
        window.setTimeout(() => setToast(""), 1800);
    }

    const totalColors = groups.reduce((total, group) => total + group.colors.length, 0);

    return (
        <main className="palette-app">
            <header className="topbar">
                <a className="brand-lockup" href="#" aria-label="Restaurant design system home">
                    <span className="brand-mark">R</span>
                    <span><strong>mise.</strong><small>RESTAURANT DESIGN SYSTEM</small></span>
                </a>
                <span className="version-pill">COLOR TOKENS <b>v1.2</b></span>
            </header>

            <section className="hero">
                <div className="hero-copy">
                    <div className="eyebrow"><span className="eyebrow-dot" /> YOUR INTERFACE, IN COLOR</div>
                    <h1>A thoughtful palette<br /><em>for every part</em> of service.</h1>
                    <p>One consistent color language for the guest menu, ordering flow, kitchen screen, receptionist desk and restaurant admin.</p>
                    <div className="hero-actions">
                        <button className="button button-light" onClick={() => copy(buildCss(), "Complete CSS variables")}> <span>↧</span> Copy all CSS variables</button>
                        <span className="hero-note">{totalColors} curated color tokens · {groups.length} systems</span>
                    </div>
                </div>
                <div className="hero-art" aria-label="Palette preview">
                    <div className="art-card art-card-back"><span>MENU / 04</span><div className="art-food">✳</div><strong>Made with<br />good taste.</strong></div>
                    <div className="art-card art-card-front"><span>YOUR PALETTE</span><div className="art-swatches"><i /><i /><i /><i /><i /></div><strong>Warm tones.<br />Clear signals.</strong><small>BRAND SYSTEM — 2026</small></div>
                    <div className="art-orbit" />
                </div>
            </section>

            <section className="preview-section">
                <div className="section-title-row"><div><span className="kicker">SEE IT IN CONTEXT</span><h2>How the palette works together</h2></div><p>Example components using the tokens below.</p></div>
                <div className="preview-grid">
                    <article className="preview-card menu-preview">
                        <div className="preview-label">CUSTOMER MENU</div>
                        <div className="dish-row"><div className="dish-thumb">🥘</div><div className="dish-copy"><strong>Paneer Tikka Bowl</strong><span>Smoky, rich & freshly grilled</span><small><b>VEG</b> · CHEF'S PICK</small></div><strong className="dish-price">₹249</strong></div>
                        <div className="dish-row"><div className="dish-thumb alt">🍹</div><div className="dish-copy"><strong>Mint Lime Cooler</strong><span>Fresh mint with a citrus twist</span><small><b>VEGAN</b> · COLD</small></div><strong className="dish-price">₹129</strong></div>
                        <button className="preview-cta">Add to order <span>＋</span></button>
                    </article>
                    <article className="preview-card order-preview">
                        <div className="preview-label">ORDER TRACKING <span className="live-dot">● LIVE</span></div>
                        <div className="order-number">Order #A104 <span>Table 08</span></div>
                        <div className="progress-track"><i /><i /><i /><i /></div>
                        <div className="progress-labels"><span>Received</span><b>Preparing</b><span>Ready</span><span>Served</span></div>
                        <div className="status-line"><span className="status-dot preparing" /> Your food is being prepared</div>
                        <div className="status-pills"><span className="pill-success">Payment paid</span><span className="pill-info">Dine in</span></div>
                    </article>
                    <article className="preview-card table-preview">
                        <div className="preview-label">FLOOR MANAGEMENT</div>
                        <div className="table-grid">
                            <div><i className="table-dot available" /><strong>T01</strong><small>Available</small></div>
                            <div><i className="table-dot occupied" /><strong>T02</strong><small>Occupied</small></div>
                            <div><i className="table-dot reserved" /><strong>T03</strong><small>Reserved</small></div>
                            <div><i className="table-dot cleaning" /><strong>T04</strong><small>Cleaning</small></div>
                        </div>
                        <div className="table-legend"><span>4 table states</span><span>Updated just now</span></div>
                    </article>
                </div>
            </section>

            <section className="library-section">
                <div className="section-title-row library-heading"><div><span className="kicker">THE COLOR LIBRARY</span><h2>Every color has a job.</h2><p>Explore the tokens, see where they belong, and copy exactly what you need.</p></div><div className="library-count"><strong>{totalColors}</strong><span>COLOR TOKENS</span></div></div>
                <div className="filter-bar">
                    <label className="search-box"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search color, HEX, variable or use..." /><kbd>⌘ K</kbd></label>
                    <div className="category-filters">{categories.map((category) => <button key={category} className={activeCategory === category ? "filter active" : "filter"} onClick={() => setActiveCategory(category)}>{category === "All" ? "All colors" : category}</button>)}</div>
                </div>

                {filteredGroups.length === 0 && <div className="empty-state">No matching colors. Try a different search.</div>}

                {filteredGroups.map((group, index) => (
                    <section className="color-group" key={group.title}>
                        <div className="group-heading"><div className="group-index">{String(index + 1).padStart(2, "0")}</div><div><h3>{group.title}</h3><p>{group.subtitle}</p></div><span className="group-count">{group.colors.length} TOKENS</span></div>
                        <div className="color-grid">
                            {group.colors.map((color) => (
                                <article className="color-card" key={color.variable}>
                                    <button className="color-swatch" style={{ backgroundColor: color.hex }} onClick={() => copy(color.hex, color.hex)} aria-label={`Copy ${color.name} HEX value`} title="Copy HEX">
                                        <span className="swatch-copy">COPY HEX ↗</span><span className="swatch-hex">{color.hex}</span>
                                    </button>
                                    <div className="color-details">
                                        <div className="color-name-row"><h4>{color.name}</h4><span className="color-role">{color.role}</span></div>
                                        <button className="variable-copy" onClick={() => copy(color.variable, color.variable)}><code>{color.variable}</code><span>Copy token</span></button>
                                        <div className="rgb-line">RGB <b>{hexToRgb(color.hex)}</b></div>
                                        <div className="use-heading">WHERE TO USE IT</div>
                                        <ul className="use-list">{color.uses.map((use) => <li key={use}>{use}</li>)}</ul>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>
                ))}
            </section>

            <section className="guidelines">
                <div><span className="kicker">A FEW RULES TO KEEP IT CLEAN</span><h2>Good color is<br />more than decoration.</h2></div>
                <div className="guideline-list">
                    <article><b>01</b><div><strong>Use neutrals for most of the screen.</strong><p>Keep large surfaces warm white or canvas. Save strong colors for actions, status and small accents.</p></div></article>
                    <article><b>02</b><div><strong>One meaning, one color.</strong><p>Green always means success or available. Red means danger or occupied. Don't change meanings between dashboards.</p></div></article>
                    <article><b>03</b><div><strong>Protect text contrast.</strong><p>Don't put small white text on pale tints. Use the deeper status shade for text and icons on tinted backgrounds.</p></div></article>
                    <article><b>04</b><div><strong>Never rely on color alone.</strong><p>Pair status colors with labels or icons so the interface remains clear for everyone.</p></div></article>
                </div>
            </section>

            <footer className="page-footer"><span className="footer-mark">mise.</span><span>Restaurant ordering design system</span><span>BUILT FOR SERVICE · 2026</span></footer>
            <div className={`toast ${toast ? "show" : ""}`} role="status" aria-live="polite">{toast}</div>
        </main>
    );
}