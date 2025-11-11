import { createSlice } from '@reduxjs/toolkit';

// Initial dummy data
const generateDummyData = () => {
  const names = [
    { name: 'Freda', email: 'fwinger0@fc2.com', phone: '5967957999', website: '', industry: '', status: true, remark: 'nulla nisl nunc nisl duis' },
    { name: 'Aloysius', email: 'amellanby1@lycos.com', phone: '4988111631', website: 'http://sun.com', industry: 'Real Estate Investment Trusts', status: false, remark: 'id omare imperdiet' },
    { name: 'Dalli', email: 'dturnell2@reference.com', phone: '9919131652', website: 'http://51.la', industry: 'Hospital/Nursing Management', status: true, remark: 'auctor gravida sem' },
    { name: 'Kort', email: 'ktrittam3@sakura.ne.jp', phone: '4928500329', website: 'http://walmart.com', industry: 'EDP Services', status: false, remark: 'quis turpis' },
    { name: 'Heall', email: 'hsilson4@pinterest.com', phone: '3862338325', website: 'http://si.edu', industry: 'n/a', status: true, remark: 'platea dictumst aliquam' },
    { name: 'Sheeree', email: 'sjeannin5@bigcartel.com', phone: '4335616798', website: 'https://amazon.com', industry: 'Automotive Aftermarket', status: false, remark: 'eget orci vehicula' },
    { name: 'Hildegarde', email: 'hdurdy6@mysql.com', phone: '8059908180', website: 'https://huffingtonpost.com', industry: 'Industrial Specialties', status: true, remark: 'eu est' },
    { name: 'Hulda', email: 'hcruickshanks7@answers.com', phone: '8705495500', website: 'https://yandex.ru', industry: 'Package Goods/Cosmetics', status: false, remark: '' },
    { name: 'Shae', email: 'stales8@google.pl', phone: '4628674456', website: 'http://mayoclinic.com', industry: 'Industrial Machinery/Components', status: true, remark: '' },
    { name: 'Jana', email: 'jhugk9@wikispaces.com', phone: '4222905888', website: 'https://jugem.jp', industry: 'n/a', status: false, remark: '' },
  ];

  // Generate more data to have enough for pagination
  const additionalData = [];
  for (let i = 10; i < 100; i++) {
    additionalData.push({
      id: i,
      name: `User ${i}`,
      email: `user${i}@example.com`,
      phone: `${Math.floor(1000000000 + Math.random() * 9000000000)}`,
      website: i % 3 === 0 ? `https://example${i}.com` : '',
      industry: ['Technology', 'Healthcare', 'Finance', 'Education', 'Retail', 'n/a'][i % 6],
      status: i % 2 === 0,
      remark: i % 4 === 0 ? `Remark for user ${i}` : '',
    });
  }

  return [...names.map((item, index) => ({ id: index + 1, ...item })), ...additionalData];
};

const initialState = {
  data: generateDummyData(),
  filteredData: generateDummyData(),
  currentPage: 1,
  itemsPerPage: 10,
  sortConfig: { key: null, direction: 'asc' },
  globalFilter: '',
};

const tableSlice = createSlice({
  name: 'table',
  initialState,
  reducers: {
    setGlobalFilter: (state, action) => {
      const previousFilter = state.globalFilter;
      state.globalFilter = action.payload;
      // Reset to first page only when filter actually changes
      if (previousFilter !== action.payload) {
        state.currentPage = 1;
      }
    },
    setSortConfig: (state, action) => {
      state.sortConfig = action.payload;
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    setFilteredData: (state, action) => {
      state.filteredData = action.payload;
    },
    addNewRecord: (state, action) => {
      const maxId = state.data.length > 0 ? Math.max(...state.data.map(item => item.id)) : 0;
      const newRecord = {
        id: maxId + 1,
        ...action.payload,
      };
      state.data.push(newRecord);
      // Filtered data will be updated by the useEffect in Table component
    },
    updateRecord: (state, action) => {
      const { id, ...updatedData } = action.payload;
      const index = state.data.findIndex(item => item.id === id);
      if (index !== -1) {
        state.data[index] = { ...state.data[index], ...updatedData };
        // Filtered data will be updated by the useEffect in Table component
      }
    },
    deleteRecord: (state, action) => {
      const id = action.payload;
      state.data = state.data.filter(item => item.id !== id);
      // Filtered data will be updated by the useEffect in Table component
    },
  },
});

export const {
  setGlobalFilter,
  setSortConfig,
  setCurrentPage,
  setFilteredData,
  addNewRecord,
  updateRecord,
  deleteRecord,
} = tableSlice.actions;

export default tableSlice.reducer;

