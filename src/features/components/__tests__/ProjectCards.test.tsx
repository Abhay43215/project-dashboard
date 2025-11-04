import React from 'react'
import { render, screen } from '@testing-library/react'
import ProjectCards from '../ProjectCards'

test('renders project cards', () => {
  render(<ProjectCards />)
  const project = screen.getByText(/Apollo UI/i)
  expect(project).toBeInTheDocument()
})
