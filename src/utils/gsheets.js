/**
 * Utility to fetch data from a public Google Sheet published as CSV.
 * To use: 
 * 1. Open Google Sheet
 * 2. File > Share > Publish to web
 * 3. Select 'Entire Document' and 'Comma-separated values (.csv)'
 * 4. Copy the link and use the ID or full URL here.
 */

export const fetchScholarshipsFromSheet = async (sheetUrl) => {
    // Placeholder URL for demonstration if none provided
    const defaultUrl = "https://docs.google.com/spreadsheets/d/e/2PACX-1vT-R-GvG_B6k_Xz9-Y-v_z_Vp8_X8_U_e_q_2_E_W_I_0_L_S_T_A_N_D_I_N_G/pub?output=csv";
    const url = sheetUrl || defaultUrl;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Failed to fetch Google Sheet data");
        const csvData = await response.text();
        return parseCSV(csvData);
    } catch (error) {
        console.error("Error fetching scholarships:", error);
        return []; // Return empty array as fallback
    }
};

const parseCSV = (csvText) => {
    const lines = csvText.split('\n').filter(line => line.trim() !== '');
    if (lines.length < 2) return [];

    const headers = lines[0].split(',').map(h => h.trim().toLowerCase().replace(/ /g, '_'));

    return lines.slice(1).map(line => {
        const values = line.split(',').map(v => v.trim());
        const entry = {};
        headers.forEach((header, index) => {
            entry[header] = values[index];
        });

        // Transform raw sheet data into our expected structure
        return {
            id: entry.id || Math.random().toString(36).substr(2, 9),
            name: entry.name || entry.university_name || "Unknown University",
            university: entry.university || entry.institution || "Unknown Institution",
            location: entry.location || `${entry.city || ''}, ${entry.country || ''}`,
            country: entry.country || "Global",
            major: entry.major || entry.department || "General",
            fundingType: entry.funding_type || entry.funding || "Full",
            image: entry.visuals || entry.image || `https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=800`,
            applyUrl: entry.apply_url || entry.link || "#",
            amount: entry.amount || entry.financial_details || "Varies",
            deadline: entry.deadline || "TBA"
        };
    });
};
