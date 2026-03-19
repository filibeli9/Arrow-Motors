import { useState } from "react";
import { Tab, Tabs } from "react-bootstrap";
import "./product-specification.scss";

const ProductSpecification = ({ product }) => {
  const [key, setKey] = useState("motor");

  return (
    <>
      <h1 className="my-3 text-center fw-bolder">TEKNİK ÖZELLİKLER</h1>
      <Tabs
        id="controlled-tab-example"
        activeKey={key}
        onSelect={(k) => setKey(k)}
        className="mb-3"
      >
        <Tab eventKey="motor" title="Motor">
          <table className="table w-50">
            <tbody>
              {product.specifications?.map((specification) => (
                <tr
                  key={specification.id || specification.title}
                  className="border-bottom border-light-subtle"
                >
                  <td className="border-end border-light-subtle tableCell p-3">
                    {specification.title}
                  </td>
                  <td className="p-3">{specification.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Tab>
        <Tab eventKey="detaylar" title="Detaylar">
          <table className="table w-100">
            <tbody>
              {product.details?.map((detail) => (
                <tr
                  key={detail.id || detail.title}
                  className="border-bottom border-light-subtle"
                >
                  <td className="border-end border-light-subtle tableCell p-3">
                    {detail.title}
                  </td>
                  <td className="p-3">{detail.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Tab>
      </Tabs>
    </>
  );
};

export default ProductSpecification;
