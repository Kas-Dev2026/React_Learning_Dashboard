function Product({ name, price, quantity }) {
  return (
    <div>
      <p>Name: {name}</p>

      <p>Price: {price}</p>

      <p>Quantity: {quantity}</p>

      <p>Total Price: {price * quantity}</p>
    </div>
  );
}

function ProductProps() {
  return (
    <div>
      <Product
        name="Laptop"
        price={50000}
        quantity={2}
      />

      <Product
        name="Phone"
        price={20000}
        quantity={3}
      />
    </div>
  );
}

export default ProductProps;