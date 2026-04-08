import { useDispatch, useSelector } from 'react-redux';
import './App.css';
import Input from './components/Input';
import Row from './components/Row';
import ShowDraft from './components/ShowDraft';
import {
  inputData,
  submitAllDraft,
  taxType,
} from './features/invoice/invoiceSlice';

function App() {
  const dispatch = useDispatch();
  const { invoiceInfo, headerData, subTotal, taxTotal, total, totalItems } =
    useSelector((state) => {
      return state.invoice;
    });
  // console.log(data);

  // const row = data.invoiceInfo;
  // const headers = data.headerData;
  console.log(totalItems);
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      headerData,
      invoiceInfo,
      subTotal,
      taxTotal,
      total,
    };
    dispatch(submitAllDraft(data));
  };

  return (
    <>
      <div className="container mx-auto h-200 my-10 bg-gray-300 p-5">
        <form onSubmit={handleSubmit}>
          <div className="flex items-center gap-5">
            <fieldset className="fieldset w-60">
              <legend className="fieldset-legend">To</legend>
              <select
                required
                value={headerData.to}
                onChange={(e) =>
                  dispatch(inputData({ field: 'to', value: e.target.value }))
                }
                className="select"
              >
                <option value={''}>Pick a user</option>
                <option value={'user 1'}>user 1</option>
                <option value={'user 2'}>user 2</option>
                <option value={'user 3'}>user 3</option>
              </select>
            </fieldset>
            <Input
              name="Date"
              type="date"
              onChange={(e) =>
                dispatch(inputData({ field: 'date', value: e.target.value }))
              }
            />
            <Input
              name="Due Date"
              type="date"
              onChange={(e) =>
                dispatch(inputData({ field: 'dueDate', value: e.target.value }))
              }
            />
            <Input
              name="Invoice #"
              type="text"
              onChange={(e) =>
                dispatch(
                  inputData({ field: 'invoiceNo', value: e.target.value })
                )
              }
            />
            <Input
              name="Reference"
              type="text"
              onChange={(e) =>
                dispatch(
                  inputData({ field: 'reference', value: e.target.value })
                )
              }
            />
          </div>

          <div className="flex justify-between mt-10">
            <fieldset className="fieldset w-60">
              <select
                required
                className="select"
                onChange={(e) =>
                  dispatch(
                    inputData({ field: 'amountsType', value: e.target.value })
                  )
                }
              >
                <option value={''}>Pick </option>
                <option value={'rupee'}>rupee</option>
              </select>
            </fieldset>
            <div className="flex items-center gap-5">
              <legend className="text-sm font-semibold">Amounts are :</legend>
              <select
                required
                className="select w-60"
                defaultValue={'tax'}
                onChange={(e) => {
                  dispatch(
                    inputData({ field: 'amountsAre', value: e.target.value })
                  );
                  dispatch(taxType({ value: e.target.value }));
                }}
              >
                <option value={'tax'}>Tax Exclusive</option>
                <option value={'tax Inclusive'}>Tax Inclusive</option>
                <option value={'noTax'}>No Tax</option>
              </select>
            </div>
          </div>

          {/* Rows Table */}
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr className="bg-base-200">
                  <th>Item</th>
                  <th>Description</th>
                  <th>Qty</th>
                  <th>Unit Price</th>
                  <th>Disc %</th>
                  <th>Account</th>
                  <th>Tax Rate</th>
                  <th>Amount RUPEE</th>
                </tr>
              </thead>
              <tbody>
                <Row invoiceInfo={invoiceInfo} />
              </tbody>
            </table>
          </div>

          <div className="mt-2 flex gap-3">
            <button
              type="submit"
              className="text-sm text-white px-5 py-2 bg-blue-500 cursor-pointer"
            >
              Submit
            </button>
          </div>
        </form>

        <div className="flex flex-col items-end">
          <h2 className="text-sm font-bold mt-10">SubTotal: {subTotal}</h2>
          <h2 className="text-sm font-bold ">
            {headerData.amountsAre || 'tax'}: {taxTotal}
          </h2>
          <h2 className="text-sm font-bold mt-5">Total: {total}</h2>
        </div>

        <ShowDraft />
      </div>
    </>
  );
}

export default App;
