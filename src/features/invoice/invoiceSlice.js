import { createSlice } from '@reduxjs/toolkit';

export const initialState = {
  headerData: {
    to: '',
    date: '',
    dueDate: '',
    invoiceNo: '',
    reference: '',
    amountsType: '',
    amountsAre: '',
  },
  invoiceInfo: {
    item: '',
    description: '',
    qty: 0,
    unitPrice: 0,
    disc: 0,
    account: '',
    taxRate: '',
    amountRupee: 0,
  },
  subTotal: 0,
  taxTotal: 0,
  total: 0,
  totalItems: [],
};

const invoiceSlice = createSlice({
  name: 'invoice',
  initialState,
  reducers: {
    inputData: (state, action) => {
      const { field, value } = action.payload;
      state.headerData[field] = value;
      state.invoiceInfo[field] = value;
    },
    updateData: (state, action) => {
      const { field, value } = action.payload;
      state.invoiceInfo[field] = value;
      state.subTotal =
        Number(state.invoiceInfo.unitPrice) * Number(state.invoiceInfo.qty);
      state.total = state.subTotal + state.taxTotal - state.invoiceInfo.disc;
    },
    taxCalculate: (state, action) => {
      console.log(action.payload);
      if ('5%' === action.payload) {
        state.taxTotal = state.subTotal * 0.05;
        state.total = state.subTotal + state.taxTotal - state.invoiceInfo.disc;
      } else if ('15%' === action.payload) {
        state.taxTotal = state.subTotal * 0.15;
        state.total = state.subTotal + state.taxTotal - state.invoiceInfo.disc;
      }
    },
    taxType: (state, action) => {
      const { value } = action.payload;
      if ('tax' === value) {
        state.total = state.subTotal + state.taxTotal - state.invoiceInfo.disc;
      } else if ('tax Inclusive' === value) {
        state.total = state.subTotal - state.invoiceInfo.disc;
      } else if ('noTax' === value) {
        state.total = state.subTotal - state.invoiceInfo.disc;
      }
    },
    discountCalculate: (state, action) => {
      const { value } = action.payload;
      if ('5%' === value) {
        state.invoiceInfo.disc = state.subTotal * 0.05;
        state.total = state.subTotal + state.taxTotal - state.invoiceInfo.disc;
      } else if ('15%' === value) {
        state.invoiceInfo.disc = state.subTotal * 0.15;
        state.total = state.subTotal + state.taxTotal - state.invoiceInfo.disc;
      } else if ('' === value) {
        state.total = state.subTotal + state.taxTotal;
      }
    },
    submitAllDraft: (state, action) => {
      state.totalItems.push(action.payload);
    },
  },
});

export const {
  inputData,
  updateData,
  taxCalculate,
  taxType,
  discountCalculate,
  submitAllDraft,
} = invoiceSlice.actions;
export default invoiceSlice.reducer;
