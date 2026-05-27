// Import and export are ES5 modules features that let you share code between JavaScript files.

// Import: It gets imported from other modules.
// Export: It gets exported from other modules.

//! Two types:
    // 1.Default import/export
    // 2.Named import/export
//! Default:
    //? 1. one value per one file
    //? 2. any name can be given to the imported value
    //? 3. no {} needed.
    //? 4. ex: export default great;
//! Named:
    //? 1. multiple values per one file
    // ?2. the same name must be given to the imported value
    // ?3. {} needed.
    // ?4. ex: export const great = "Great";


export default function ageCalculator(birthYear) {
    let currentYear = new Date().getFullYear();
    return currentYear - birthYear;
}

    