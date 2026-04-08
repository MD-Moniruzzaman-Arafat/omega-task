import { useSelector } from 'react-redux';

export default function ShowDraft() {
  const { totalItems } = useSelector((state) => {
    return state.invoice;
  });
  console.log(totalItems);
  return (
    <>
      <h2 className="text-2xl font-bold mb-4">Draft Invoices</h2>
      {totalItems.length === 0 ? (
        <p>No draft invoices available.</p>
      ) : (
        <ul className="flex gap-1">
          {totalItems.map((item, index) => {
            console.log(item);
            return (
              <>
                <div
                  key={index}
                  className="w-50 border border-gray-400 p-4 mb-4"
                >
                  <p>Id: {item.headerData.invoiceNo}</p>
                  <p>Item: {item.invoiceInfo.item}</p>
                  <p>Description: {item.invoiceInfo.description}</p>
                  <p>Quantity: {item.invoiceInfo.qty}</p>
                  <p>Unit Price: {item.invoiceInfo.unitPrice}</p>
                </div>
              </>
            );
          })}
        </ul>
      )}
    </>
  );
}
