import { Search } from 'lucide-react'
import Input from './Input.jsx'

function SearchInput({
  id = 'search',
  label = 'Search',
  placeholder = 'Search',
  hideLabel = true,
  ...props
}) {
  return (
    <div>
      {hideLabel ? (
        <label className="sr-only" htmlFor={id}>
          {label}
        </label>
      ) : null}
      <Input
        id={id}
        label={hideLabel ? undefined : label}
        placeholder={placeholder}
        type="search"
        leftElement={<Search aria-hidden="true" size={18} strokeWidth={2} />}
        {...props}
      />
    </div>
  )
}

export default SearchInput
