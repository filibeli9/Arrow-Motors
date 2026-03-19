import { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import "./product-features.scss";

const ProductFeatures = ({ product }) => {
  const [displayTorque, setDisplayTorque] = useState(0);
  const [displayPower, setDisplayPower] = useState(0);
  const [displayEnginePower, setDisplayEnginePower] = useState(0);
  const [displayChargeDistance, setDisplayChargeDistance] = useState(0);
  const [displayEngineCapacity, setDisplayEngineCapacity] = useState(0);
  const [displayMaxSpeed, setDisplayMaxSpeed] = useState(0);

  useEffect(() => {
    const duration = 5000;
    const steps = 700;
    const interval = duration / steps;

    const torqueValue = parseFloat(product.torque);
    const powerValue = parseFloat(product.power);
    const engineCapacityValue = parseFloat(product.engineCapacity);
    const enginePowerValue = parseFloat(product.enginePower);
    const chargeDistanceValue = parseFloat(product.chargeDistance);
    const maxSpeedValue = parseFloat(product.maxSpeed);

    const maxVal = Math.max(
      torqueValue || enginePowerValue,
      powerValue || chargeDistanceValue,
      engineCapacityValue || maxSpeedValue
    );

    const torqueIncrement = torqueValue / maxVal;
    const powerIncrement = powerValue / maxVal;
    const enginePowerIncrement = enginePowerValue / maxVal;
    const engineCapacityIncrement = engineCapacityValue / maxVal;
    const chargeDistanceIncrement = chargeDistanceValue / maxVal;
    const maxSpeedIncrement = maxSpeedValue / maxVal;

    let currentTorque = 0;
    let currentPower = 0;
    let currentEnginePower = 0;
    let currentEngineCapacity = 0;
    let currentChargeDistance = 0;
    let currentMaxSpeed = 0;

    const timer = setInterval(() => {
      currentTorque = Math.min(currentTorque + torqueIncrement, torqueValue);
      currentPower = Math.min(currentPower + powerIncrement, powerValue);
      currentEnginePower = Math.min(
        currentEnginePower + enginePowerIncrement,
        enginePowerValue
      );
      currentEngineCapacity = Math.min(
        currentEngineCapacity + engineCapacityIncrement,
        engineCapacityValue
      );
      currentChargeDistance = Math.min(
        currentChargeDistance + chargeDistanceIncrement,
        chargeDistanceValue
      );
      currentMaxSpeed = Math.min(
        currentMaxSpeed + maxSpeedIncrement,
        maxSpeedValue
      );

      setDisplayTorque(currentTorque.toFixed(2));
      setDisplayPower(currentPower.toFixed(2));
      setDisplayEnginePower(currentEnginePower.toFixed(2));
      setDisplayChargeDistance(currentChargeDistance.toFixed(2));
      setDisplayEngineCapacity(currentEngineCapacity.toFixed(2));
      setDisplayMaxSpeed(currentMaxSpeed.toFixed(2));

      if (
        currentTorque >= torqueValue &&
        currentPower >= powerValue &&
        currentEngineCapacity >= engineCapacityValue &&
        currentEnginePower >= enginePowerValue &&
        currentChargeDistance >= chargeDistanceValue &&
        currentMaxSpeed >= maxSpeedValue
      ) {
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [product]);

  const isSpecialProduct = ["ZR7", "AR-EV", "GOLF 01", "BELGRAD"].includes(
    product.name
  );

  return (
    <Container>
      {product.name === "SMART 100" ? null : (
        <Row className="d-flex bg-light mb-4 mt-0 py-auto flex-column gap-5 justify-content-between feats">
          <Col
            sm={12}
            md={3}
            lg={12}
            className="d-flex flex-column bg-info text-center justify-content-between align-items-center"
            style={{ padding: "2rem" }}
          >
            <span className="fs-1 text-primary">
              {isSpecialProduct ? displayEnginePower : displayTorque}
            </span>
            <span className="fs-4">{isSpecialProduct ? "KW" : "NM"}</span>
            <span className="fs-5">
              {isSpecialProduct ? "MOTOR GÜCÜ" : "MAKSİMUM TORK"}
            </span>
          </Col>
          <Col
            sm={12}
            md={3}
            lg={12}
            className="d-flex flex-column bg-info text-center justify-content-between align-items-center"
            style={{ padding: "2rem" }}
          >
            <span className="fs-1 text-primary">
              {isSpecialProduct ? displayChargeDistance : displayPower}
            </span>
            <span className="fs-4">{isSpecialProduct ? "KM" : "HP"}</span>
            <span className="fs-5">
              {isSpecialProduct ? "ŞARJ MESAFESİ" : "MAKSİMUM GÜÇ"}
            </span>
          </Col>
          <Col
            sm={12}
            md={3}
            lg={12}
            className="d-flex flex-column bg-info text-center justify-content-between align-items-center"
            style={{ padding: "2rem" }}
          >
            <span className="fs-1 text-primary">
              {isSpecialProduct ? displayMaxSpeed : displayEngineCapacity}
            </span>
            <span className="fs-4">{isSpecialProduct ? "KM/H" : "CC"}</span>
            <span className="fs-5">
              {isSpecialProduct ? "MAKSİMUM HIZ" : "SİLİNDİR HACMİ"}
            </span>
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default ProductFeatures;
