/* eslint-disable react/prop-types */
const Input = ({handleChange, hint,count}) => {
  return (
    <div className="input">
      {
        hint &&
          <label htmlFor="input">
            <span>{count}</span>{hint}
          </label>
      }
      <input
        type="text"
        id="input"
        onChange={handleChange}
      />
    </div>
  );
};

export default Input;
