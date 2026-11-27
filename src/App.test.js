import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import BooksList from './components/BooksList';
import { SearchContext } from './components/SearchContext';

function renderResults(books, setQuery = jest.fn()) {
  render(
    <SearchContext.Provider value={{ setQuery }}>
      <MemoryRouter>
        <Routes>
          <Route path="/" element={<BooksList books={books} />} />
          <Route path="/book/:bookId" element={<h1>Book details</h1>} />
        </Routes>
      </MemoryRouter>
    </SearchContext.Provider>
  );
  return setQuery;
}

test('shows API book metadata and opens its detail route', () => {
  const setQuery = renderResults([{
    id: 'book-123',
    volumeInfo: {
      title: 'The Left Hand of Darkness',
      authors: ['Ursula K. Le Guin'],
      description: 'A journey across an unfamiliar world.',
      imageLinks: { thumbnail: 'https://example.com/cover.jpg' }
    }
  }]);

  expect(screen.getByRole('heading', { name: 'The Left Hand of Darkness' })).toBeInTheDocument();
  expect(screen.getByText(/Ursula K. Le Guin/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Ver más' }));
  expect(setQuery).toHaveBeenCalledWith('');
  expect(screen.getByRole('heading', { name: 'Book details' })).toBeInTheDocument();
});

test('handles a book with no author, description or cover', () => {
  renderResults([{ id: 'unknown-book', volumeInfo: { title: 'Untitled collection' } }]);
  expect(screen.getByText(/Autor desconocido/)).toBeInTheDocument();
  expect(screen.getByText('Descripción no disponible')).toBeInTheDocument();
});

test('accepts an empty result list', () => {
  renderResults([]);
  expect(screen.queryByRole('button', { name: 'Ver más' })).not.toBeInTheDocument();
});
