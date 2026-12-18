import React from 'react';

export const portableTextComponents = {
	// TEXT BLOCKS
	block: {
		normal: ({ children, value }) => {
			const isEmpty = !value?.children?.some(child => child._type !== 'span' || child.text?.trim());

			if (isEmpty) {
				return <div aria-hidden='true' className='h-4' />;
			}

			return <p className='leading-[1.2]'>{children}</p>;
		},

		// HEADINGS
		h2: ({ children }) => <h2 className='font-[500] leading-[1.2]'>{children}</h2>,

		h3: ({ children }) => <h3 className='font-[500] leading-[1.2]'>{children}</h3>,

		// QUOTES
		blockquote: ({ children }) => <blockquote className='leading-[1.2] italic'>{children}</blockquote>,
	},

	// TEXT FORMATTING
	marks: {
		strong: ({ children }) => <strong className='font-[500]'>{children}</strong>,

		em: ({ children }) => <em>{children}</em>,
	},

	// LISTS
	list: {
		bullet: ({ children }) => <ul className='list-disc pl-5 leading-[1.2]'>{children}</ul>,

		number: ({ children }) => <ol className='list-decimal pl-5 leading-[1.2]'>{children}</ol>,
	},

	// LIST ITEMS
	listItem: {
		bullet: ({ children }) => <li>{children}</li>,

		number: ({ children }) => <li>{children}</li>,
	},
};