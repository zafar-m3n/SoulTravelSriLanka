import ReactSelect from 'react-select'

/* react-select, styled for the dark plan section. */
export default function Select({ inputId, ...props }) {
  return (
    <ReactSelect
      inputId={inputId}
      unstyled
      isSearchable={false}
      classNames={{
        control: ({ isFocused }) =>
          `min-h-14 cursor-pointer border-b px-0 transition-colors ${isFocused ? 'border-saffron' : 'border-paper/25 hover:border-paper/50'}`,
        valueContainer: () => 'gap-1 py-2',
        placeholder: () => 'text-paper/55',
        singleValue: () => 'text-paper text-[1.15rem]',
        input: () => 'text-paper',
        indicatorsContainer: () => 'text-paper/60',
        dropdownIndicator: ({ selectProps }) =>
          `transition-transform duration-300 ${selectProps.menuIsOpen ? 'rotate-180' : ''}`,
        menu: () => 'mt-2 overflow-hidden rounded-2xl bg-paper text-ink shadow-[0_24px_60px_-20px_rgb(0_0_0/0.6)]',
        menuList: () => 'py-2 max-h-72',
        option: ({ isFocused, isSelected }) =>
          `cursor-pointer px-4 py-2.5 ${isSelected ? 'bg-night text-paper' : isFocused ? 'bg-mist' : ''}`,
        noOptionsMessage: () => 'px-4 py-3 text-ink-soft',
      }}
      {...props}
    />
  )
}
