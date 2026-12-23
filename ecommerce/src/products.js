// Product names come from the supplied handwritten list and the existing site.
// Descriptions are intentionally broad until specifications and prices are confirmed.
// Size/price lists below come from the owner's price list (sizes in feet, prices in Indian rupees, per board).
// `optionName` is [singular, plural] for products whose options are not sizes.
// Products without `options` have no confirmed price yet and stay "Price on request".
const ft = rows => rows.map(([size, price]) => ({ label: `${size.replace('x', ' × ')} ft`, price }));
const writingBoardSizes = ft([['1x1.5', 350], ['2x1.5', 450], ['2x2', 600], ['2x3', 850], ['3x4', 1200], ['4x5', 1800], ['4x6', 2500], ['4x8', 3600], ['4x10', 4700], ['4x12', 6500]]);

const catalogue = [
  { id: 'whiteboard', name: 'Whiteboard', category: 'Writing boards', tag: 'Popular', visual: 'white', summary: 'A clear writing surface for classrooms, meeting rooms and everyday planning.', uses: ['Classrooms', 'Offices'], keywords: 'white marker dry erase writing', options: writingBoardSizes },
  { id: 'greenboard', name: 'Greenboard', category: 'Writing boards', tag: 'Classroom pick', visual: 'green', summary: 'The familiar green writing board for teaching, practice and shared ideas.', uses: ['Classrooms', 'Institutions'], keywords: 'green chalk classroom writing', options: writingBoardSizes },
  { id: 'chalkboard', name: 'Chalkboard', category: 'Writing boards', visual: 'black', summary: 'A classic chalk writing surface for lessons and announcements.', uses: ['Classrooms', 'Institutions'], keywords: 'black chalk writing', options: writingBoardSizes },
  { id: 'pinup-notice', name: 'Pin-up Notice Board', category: 'Display boards', visual: 'pin', summary: 'Keep notices, reminders and important information in view.', uses: ['Offices', 'Institutions'], keywords: 'notice pin bulletin display', options: writingBoardSizes },
  { id: 'combination', name: 'Combination Board', category: 'Display boards', visual: 'combo', summary: 'Bring writing and display space together on one board.', uses: ['Classrooms', 'Offices'], keywords: 'combo writing notice pin display', options: ft([['2x1.5', 600], ['2x3', 1200], ['3x4', 1800], ['4x6', 4000], ['4x8', 5000]]) },
  { id: 'acrylic-cover', name: 'Acrylic Cover Board', category: 'Display boards', visual: 'acrylic', summary: 'A covered display format for presenting information neatly.', uses: ['Offices', 'Institutions'], keywords: 'acrylic cover display notice', options: ft([['2x1.5', 1200], ['2x3', 2400], ['3x4', 4800], ['4x6', 9600], ['4x8', 12800]]) },
  { id: 'magnetic', name: 'Magnetic Board', category: 'Specialty boards', visual: 'magnetic', summary: 'A board option for arranging notes and visual information.', uses: ['Classrooms', 'Offices'], keywords: 'magnet magnetic writing', options: ft([['2x1.5', 1500], ['2x3', 3000], ['3x4', 6000], ['4x6', 12000], ['4x8', 24000]]) },
  { id: 'ceramic', name: 'Ceramic Board', category: 'Specialty boards', visual: 'ceramic', summary: 'A ceramic board option for a clean, professional space.', uses: ['Offices', 'Institutions'], keywords: 'ceramic writing', options: ft([['3x4', 8400], ['4x6', 16800], ['4x8', 22400]]) },
  { id: 'key-board', name: 'Key Board', category: 'Specialty boards', visual: 'key', summary: 'An organised board format for keeping track of keys.', uses: ['Offices', 'Institutions'], keywords: 'key storage organisation' },
  { id: 'drawing', name: 'Drawing Board', category: 'Specialty boards', visual: 'drawing', summary: 'A dedicated surface for sketching, drafting and creative work.', uses: ['Classrooms', 'Institutions'], keywords: 'drawing sketch art draft', options: [{ label: 'Half size', price: 300 }, { label: 'Full size', price: 600 }] },
  { id: 'digital', name: 'Digital Board', category: 'Specialty boards', tag: 'Interactive', visual: 'digital', summary: 'Explore a digital display option for presentations and learning.', uses: ['Classrooms', 'Offices'], keywords: 'interactive digital screen display', options: [{ label: '75 inch', price: 160000 }, { label: '85 inch', price: 200000 }] },
  // Everything that is not a board. Prices come from the owner's messages; no `options` means not yet confirmed.
  { id: 'tripod-stand', group: 'stands', name: 'Tripod Stand', visual: 'tripod', summary: 'A three-leg stand for holding a board where wall mounting does not suit.', uses: ['Classrooms', 'Offices'], keywords: 'tripod board stand easel', optionName: ['Option', 'options'], options: [{ label: 'Standard', price: 1100 }] },
  { id: 'four-leg-stand', group: 'stands', name: 'Four-leg Stand', visual: 'fourleg', summary: 'A four-leg stand that supports a board on the floor, with or without wheels.', uses: ['Classrooms', 'Institutions'], keywords: 'four leg board stand wheels', optionName: ['Type', 'types'], options: [{ label: 'Without wheels', price: 3000 }, { label: 'With wheels', price: 4500 }] },
  { id: 'desk-bench', group: 'furniture', name: 'Desk Bench', visual: 'bench', summary: 'A joined desk and bench for classroom seating. The 2-seater is made with ply and MS pipe.', uses: ['Classrooms', 'Institutions'], keywords: 'desk bench school furniture seating', optionName: ['Seating', 'seating options'], options: [{ label: '2-seater (ply, MS pipe)', price: 2500 }, { label: '3-seater', price: 3500 }] },
  { id: 'office-table', group: 'furniture', name: 'Office Table', visual: 'table', summary: 'A work table for offices, staff rooms and reception areas.', uses: ['Offices', 'Institutions'], keywords: 'office table desk furniture', optionName: ['Option', 'options'], options: [{ label: 'Standard', price: 12000 }] },
  { id: 'bookcase', group: 'furniture', name: 'Steel Bookcase', visual: 'bookcase', summary: 'Steel shelving to keep books and files in order.', uses: ['Offices', 'Institutions'], keywords: 'steel bookcase shelf rack library furniture', optionName: ['Material', 'materials'], options: [{ label: 'Steel', price: 11000 }] },
  { id: 'chair', group: 'furniture', name: 'Plastic Chairs', visual: 'chair', summary: 'Plastic chairs for classrooms, offices and halls.', uses: ['Classrooms', 'Offices', 'Institutions'], keywords: 'plastic chair seat seating furniture', optionName: ['Material', 'materials'], options: [{ label: 'Plastic', price: 500 }] },
  { id: 'podium', group: 'furniture', name: 'Podium', visual: 'podium', summary: 'A speaking stand for assemblies, lectures and events.', uses: ['Classrooms', 'Institutions'], keywords: 'podium lectern speech stage' },
  { id: 'fire-extinguisher', group: 'fire', name: 'Fire Extinguisher', visual: 'extinguisher', summary: 'An ABC fire extinguisher for your premises, in 2 kg, 4 kg and 6 kg.', uses: ['Classrooms', 'Offices', 'Institutions'], keywords: 'fire extinguisher safety abc', optionName: ['Capacity', 'capacities'], options: [{ label: 'ABC 2 kg', price: 2000 }, { label: 'ABC 4 kg', price: 3000 }, { label: 'ABC 6 kg', price: 4000 }] },
  { id: 'fire-ball', group: 'fire', name: 'Fire Ball', visual: 'fireball', summary: 'A ball-type fire safety device. Details are confirmed with your quote.', uses: ['Offices', 'Institutions'], keywords: 'fire ball safety', optionName: ['Option', 'options'], options: [{ label: 'Standard', price: 1600 }] },
  { id: 'fire-bucket', group: 'fire', name: 'Fire Bucket', visual: 'bucket', summary: 'The familiar red bucket kept ready at fire points.', uses: ['Offices', 'Institutions'], keywords: 'fire bucket sand water safety', optionName: ['Option', 'options'], options: [{ label: 'Standard', price: 350 }] },
  { id: 'amplifier', group: 'sound', name: 'Amplifier', visual: 'amplifier', summary: 'An amplifier to drive the sound system in a hall or campus.', uses: ['Classrooms', 'Institutions'], keywords: 'amplifier amp sound audio system' },
  { id: 'speakers', group: 'sound', name: 'Speakers', visual: 'speakers', summary: 'Speakers for announcements, assemblies and events.', uses: ['Classrooms', 'Offices', 'Institutions'], keywords: 'speaker sound audio system' },
  { id: 'cordless-mic', group: 'sound', name: 'Cordless Mic', visual: 'mic', summary: 'A wireless microphone for speaking without a trailing cable.', uses: ['Classrooms', 'Institutions'], keywords: 'cordless wireless mic microphone sound' },
  { id: 'first-aid-box', group: 'essentials', name: 'First Aid Box', visual: 'firstaid', summary: 'A first aid box to keep supplies in one known place.', uses: ['Classrooms', 'Offices', 'Institutions'], keywords: 'first aid box medical safety', optionName: ['Option', 'options'], options: [{ label: 'Standard', price: 1600 }] },
  { id: 'suggestion-box', group: 'essentials', name: 'Suggestion Box', visual: 'suggestion', summary: 'A box for collecting suggestions and feedback.', uses: ['Offices', 'Institutions'], keywords: 'suggestion complaint feedback box', optionName: ['Option', 'options'], options: [{ label: 'Standard', price: 1600 }] },
  { id: 'exam-pad', group: 'essentials', name: 'Exam Pad', visual: 'exampad', summary: 'A 4 mm exam pad for students writing tests and exams.', uses: ['Classrooms', 'Institutions'], keywords: 'exam pad clipboard writing student', optionName: ['Thickness', 'thicknesses'], options: [{ label: '4 mm', price: 60 }] },
];

// The six things the business supplies. `quote` is the matching option in the main-site enquiry form.
export const groups = [
  { id: 'boards', name: 'Boards', quote: 'Boards', blurb: 'Writing, notice and specialty boards, many priced by size.' },
  { id: 'furniture', name: 'Furniture', quote: 'Furniture', blurb: 'Desk benches, tables, bookcases, chairs and podiums.' },
  { id: 'stands', name: 'Stands', quote: 'Stands', blurb: 'Tripod and four-leg stands for boards.' },
  { id: 'fire', name: 'Fire safety', quote: 'Fire Safety', blurb: 'Extinguishers, fire balls and buckets.' },
  { id: 'sound', name: 'Sound systems', quote: 'Sound Systems', blurb: 'Amplifiers, speakers and cordless mics.' },
  { id: 'essentials', name: 'Boxes & exam pads', quote: 'First Aid / Suggestion / Complaint Boxes & Exam Pads', blurb: 'First aid boxes, suggestion boxes and exam pads.' },
];
export const groupById = Object.fromEntries(groups.map(group => [group.id, group]));

// Product photos live in public/products/<id>.webp (square, ~900px). Products listed here have none yet and show the SVG
// illustration; when a photo arrives, add the file and remove the id.
const awaitingPhoto = new Set(['combination', 'ceramic', 'key-board', 'drawing', 'cordless-mic']);
// Extra photos shown on the product page after the main one: [file, description].
const gallery = {
  whiteboard: [['whiteboard-2', 'Whiteboard with rounded corners'], ['whiteboard-size', 'Whiteboard size guide, 1.5 × 1 ft'], ['whiteboard-in-use', 'Whiteboard in an office meeting']],
  greenboard: [['greenboard-size', 'Greenboard size guide, 2 × 3 ft'], ['greenboard-in-use', 'Greenboard in a classroom']],
  chalkboard: [['chalkboard-room', 'Chalkboard on a study room wall'], ['chalkboard-in-use', 'Chalkboard in use with chalk']],
  'pinup-notice': [['pinup-notice-in-use', 'Pin-up notice board in an office'], ['pinup-notice-features', 'Pin-up board corners, frame and felt surface']],
  digital: [['digital-black', 'Digital board with a black frame'], ['digital-in-use', 'Digital board in a classroom lesson']],
  bookcase: [['bookcase-open', 'Steel bookcase with open shelves']],
  'desk-bench': [['desk-bench-black', 'Desk bench with a black frame']],
  'tripod-stand': [['tripod-stand-features', 'Tripod stand open and folded, with its top clamp, board rest, height knob and rubber feet'], ['tripod-stand-details', 'Tripod stand from the front and side, with its board holder, top clamp, frame and rubber caps']],
  'four-leg-stand': [['four-leg-stand-details', 'Four-leg stand from the front and side, with its top support, board holder, legs and rubber feet']],
};
// Boards carry their own `category` (board type); everything else uses its group name as the category.
export const products = catalogue.map(product => {
  const group = product.group ?? 'boards';
  return { ...product, group, category: product.category ?? groupById[group].name, image: awaitingPhoto.has(product.id) ? null : `/products/${product.id}.webp`, gallery: (gallery[product.id] ?? []).map(([file, alt]) => ({ src: `/products/${file}.webp`, alt })) };
});
export const productsIn = groupId => products.filter(product => product.group === groupId);

export const categories =['All boards', 'Writing boards', 'Display boards', 'Specialty boards'];
export const byId = Object.fromEntries(products.map(product => [product.id, product]));

/** Price (₹) of one board for a product and size label, or null when no confirmed price exists. */
export const priceFor = (id, size) => byId[id]?.options?.find(option => option.label === size)?.price ?? null;
/** Lowest listed price for a product, or null. */
export const startingPrice = product => product.options ? Math.min(...product.options.map(option => option.price)) : null;
export const optionName = product => product.optionName ?? ['Size', 'sizes'];
export const formatPrice = value => `₹${value.toLocaleString('en-IN')}`;
