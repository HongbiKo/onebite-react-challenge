const CurrenyInput = ({ name, money, onChangeMoney }) => {
  return (
    <>
      <label>{name}:</label>
      <input
        type="number"
        value={money}
        onChange={(e) => {
          onChangeMoney(name, e.target.value);
        }}
      />
    </>
  );
};
export default CurrenyInput;
