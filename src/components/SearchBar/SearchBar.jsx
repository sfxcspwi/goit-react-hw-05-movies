import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import css from './SearchBar.module.css';

export const SearchBar = ({ initialQuery, onSubmit }) => {
  const [value, setValue] = useState(initialQuery);

  useEffect(() => {
    setValue(initialQuery);
  }, [initialQuery]);

  const handleSubmit = event => {
    event.preventDefault();
    onSubmit(value.trim());
  };

  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <input
        type="text"
        name="query"
        value={value}
        onChange={event => setValue(event.target.value)}
        className={css.input}
        aria-label="Search movies"
      />
      <button type="submit" className={css.button}>
        Search
      </button>
    </form>
  );
};

SearchBar.propTypes = {
  initialQuery: PropTypes.string.isRequired,
  onSubmit: PropTypes.func.isRequired,
};