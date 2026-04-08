export default function Input({ name, type, no, onChange }) {
  return (
    <>
      <fieldset className="fieldset w-60">
        <legend className="fieldset-legend">{name}</legend>
        <input
          required
          type={type}
          className="input"
          placeholder="Type here"
          disabled={no}
          onChange={onChange}
        />
      </fieldset>
    </>
  );
}
