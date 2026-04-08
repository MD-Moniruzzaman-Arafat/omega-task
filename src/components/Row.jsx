import { useDispatch, useSelector } from 'react-redux';
import {
  discountCalculate,
  inputData,
  taxCalculate,
  updateData,
} from '../features/invoice/invoiceSlice';

export default function Row() {
  const dispatch = useDispatch();
  const { invoiceInfo } = useSelector((state) => {
    return state.invoice;
  });

  return (
    <>
      <tr>
        <td className="p-0 m-0 border border-gray-400">
          <input
            required
            type="text"
            value={invoiceInfo.item}
            onChange={(e) =>
              dispatch(inputData({ field: 'item', value: e.target.value }))
            }
            className="input bg-transparent w-full h-full rounded-none border-0 focus:ring-0 focus:outline-none"
            placeholder="Type here"
          />
        </td>
        <td className="p-0 m-0 border border-gray-400">
          <input
            required
            type="text"
            value={invoiceInfo.description}
            onChange={(e) =>
              dispatch(
                inputData({
                  field: 'description',
                  value: e.target.value,
                })
              )
            }
            className="input bg-transparent w-full h-full rounded-none border-0 focus:ring-0 focus:outline-none"
            placeholder="Type here"
          />
        </td>
        <td className="p-0 m-0 border border-gray-400">
          <input
            required
            type="number"
            value={invoiceInfo.qty}
            onChange={(e) => {
              dispatch(inputData({ field: 'qty', value: e.target.value }));
              dispatch(updateData({ field: 'qty', value: e.target.value }));
            }}
            className="input bg-transparent w-full h-full rounded-none border-0 focus:ring-0 focus:outline-none"
          />
        </td>
        <td className="p-0 m-0 border border-gray-400">
          <input
            required
            type="number"
            value={invoiceInfo.unitPrice}
            onChange={(e) => {
              dispatch(
                inputData({
                  field: 'unitPrice',
                  value: e.target.value,
                })
              );
              dispatch(
                updateData({
                  field: 'unitPrice',
                  value: e.target.value,
                })
              );
            }}
            className="input bg-transparent w-full h-full rounded-none border-0 focus:ring-0 focus:outline-none"
          />
        </td>
        <td className="p-0 m-0 border border-gray-400">
          <select
            required
            className="select bg-gray-300 w-60 h-full rounded-none border-0"
            onChange={(e) => {
              dispatch(inputData({ field: 'disc', value: e.target.value }));
              dispatch(discountCalculate({ value: e.target.value }));
            }}
          >
            <option value={''}>select</option>
            <option value={'5%'}>5%</option>
            <option value={'15%'}>15%</option>
          </select>
        </td>
        <td className="p-0 m-0 border border-gray-400">
          <select
            required
            className="select bg-gray-300 w-60 h-full rounded-none border-0"
            onChange={(e) =>
              dispatch(
                inputData({
                  field: 'account',
                  value: e.target.value,
                })
              )
            }
          >
            <option value={''}>select</option>
            <option value={'cash'}>cash</option>
            <option value={'Bank'}>Bank</option>
            <option value={'account payable'}>account payable</option>
          </select>
        </td>
        <td className="p-0 m-0 border border-gray-400">
          <select
            required
            className="select bg-gray-300 w-60 h-full rounded-none border-0"
            onChange={(e) => {
              dispatch(
                inputData({
                  field: 'taxRate',
                  value: e.target.value,
                })
              );
              dispatch(taxCalculate(e.target.value));
            }}
          >
            <option value={''}>select</option>
            <option value={'5%'}>5%</option>
            <option value={'15%'}>15%</option>
          </select>
        </td>
        <td className="p-0 m-0 border border-gray-400">
          <input
            required
            type="number"
            value={invoiceInfo.amountRupee}
            onChange={(e) =>
              dispatch(
                inputData({
                  field: 'amountRupee',
                  value: e.target.value,
                })
              )
            }
            className="input bg-transparent w-full h-full rounded-none border-0 focus:ring-0 focus:outline-none"
          />
        </td>
      </tr>
    </>
  );
}
