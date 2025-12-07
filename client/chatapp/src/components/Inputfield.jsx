  export const InputField = ({ name, type, label, value, ...rest }) => {
    const hasValue = value.trim() !== "";

    return (
      <div className="relative w-full">
        <input
          type={type}
          id={name}
          name={name}
          required
          value={value}
          className="peer w-full px-4 py-3.5 rounded-xl bg-white/15 text-white placeholder-transparent border-2 border-white/30 transition-all duration-300 focus:outline-none focus:bg-white/20 focus:border-[#6C63FF] focus:shadow-lg focus:shadow-[#6C63FF]/20"
          placeholder={label}
          autoComplete="off"
          {...rest}
        />

        <label
          htmlFor={name}
          className={`absolute left-3 transition-all duration-300 pointer-events-none font-semibold select-none
            ${
              hasValue
                ? "-top-3 text-xs text-white bg-[#6C63FF] rounded-md px-2.5 py-1 shadow-lg"
                : "top-3.5 text-sm text-white/70 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-white peer-focus:bg-[#6C63FF] peer-focus:rounded-md peer-focus:px-2.5 peer-focus:py-1 peer-focus:shadow-lg"
            }
          `}
        >
          {label}
        </label>
      </div>
    );
  };
