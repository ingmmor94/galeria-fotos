'use strict';

var datos = {
	fotos: {
		america: [
			{
				id: 1,
				nombre: 'America 1',
				descripcion:
					'America 1 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/america/1.jpg',
			},
			{
				id: 2,
				nombre: 'America 2',
				descripcion:
					'America 2 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/america/2.jpg',
			},
			{
				id: 3,
				nombre: 'America 3',
				descripcion:
					'America 3 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/america/3.jpg',
			},
			{
				id: 4,
				nombre: 'America 4',
				descripcion:
					'America 4 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/america/4.jpg',
			},
			{
				id: 5,
				nombre: 'America 5',
				descripcion:
					'America 5 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/america/5.jpg',
			},
			{
				id: 6,
				nombre: 'America 6',
				descripcion:
					'America 6 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/america/6.jpg',
			},
			{
				id: 7,
				nombre: 'America 7',
				descripcion:
					'America 7 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/america/7.jpg',
			},
			{
				id: 8,
				nombre: 'America 8',
				descripcion:
					'America 8 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/america/8.jpg',
			},
			{
				id: 9,
				nombre: 'America 9',
				descripcion:
					'America 9 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/america/9.jpg',
			},
			{
				id: 10,
				nombre: 'America 10',
				descripcion:
					'America 10 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/america/10.jpg',
			},
		],
		europa: [
			{
				id: 11,
				nombre: 'Europa 1',
				descripcion:
					'Europa 1 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/europa/1.jpg',
			},
			{
				id: 12,
				nombre: 'Europa 2',
				descripcion:
					'Europa 2 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/europa/2.jpg',
			},
			{
				id: 13,
				nombre: 'Europa 3',
				descripcion:
					'Europa 3 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/europa/3.jpg',
			},
			{
				id: 14,
				nombre: 'Europa 4',
				descripcion:
					'Europa 4 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/europa/4.jpg',
			},
			{
				id: 15,
				nombre: 'Europa 5',
				descripcion:
					'Europa 5 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/europa/5.jpg',
			},
			{
				id: 16,
				nombre: 'Europa 6',
				descripcion:
					'Europa 6 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/europa/6.jpg',
			},
			{
				id: 17,
				nombre: 'Europa 7',
				descripcion:
					'Europa 7 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/europa/7.jpg',
			},
			{
				id: 18,
				nombre: 'Europa 8',
				descripcion:
					'Europa 8 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/europa/8.jpg',
			},
			{
				id: 19,
				nombre: 'Europa 9',
				descripcion:
					'Europa 9 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/europa/9.jpg',
			},
			{
				id: 20,
				nombre: 'Europa 10',
				descripcion:
					'Europa 10 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/europa/10.jpg',
			},
		],

		africa: [
			{
				id: 21,
				nombre: 'África 1',
				descripcion:
					'África 1 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/africa/1.jpg',
			},
			{
				id: 22,
				nombre: 'África 2',
				descripcion:
					'África 2 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/africa/2.jpg',
			},
			{
				id: 23,
				nombre: 'África 3',
				descripcion:
					'África 3 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/africa/3.jpg',
			},
			{
				id: 24,
				nombre: 'África 4',
				descripcion:
					'África 4 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/africa/4.jpg',
			},
			{
				id: 25,
				nombre: 'África 5',
				descripcion:
					'África 5 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/africa/5.jpg',
			},
			{
				id: 26,
				nombre: 'África 6',
				descripcion:
					'África 6 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/africa/6.jpg',
			},
			{
				id: 27,
				nombre: 'África 7',
				descripcion:
					'África 7 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/africa/7.jpg',
			},
			{
				id: 28,
				nombre: 'África 8',
				descripcion:
					'África 8 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/africa/8.jpg',
			},
			{
				id: 29,
				nombre: 'África 9',
				descripcion:
					'África 9 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/africa/9.jpg',
			},
			{
				id: 30,
				nombre: 'África 10',
				descripcion:
					'África 10 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/africa/10.jpg',
			},
		],
		asia: [
			{
				id: 31,
				nombre: 'Asia 1',
				descripcion:
					'Asia 1 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/asia/1.jpg',
			},
			{
				id: 32,
				nombre: 'Asia 2',
				descripcion:
					'Asia 2 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/asia/2.jpg',
			},
			{
				id: 33,
				nombre: 'Asia 3',
				descripcion:
					'Asia 3 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/asia/3.jpg',
			},
			{
				id: 34,
				nombre: 'Asia 4',
				descripcion:
					'Asia 4 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/asia/4.jpg',
			},
			{
				id: 35,
				nombre: 'Asia 5',
				descripcion:
					'Asia 5 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/asia/5.jpg',
			},
			{
				id: 36,
				nombre: 'Asia 6',
				descripcion:
					'Asia 6 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/asia/6.jpg',
			},
			{
				id: 37,
				nombre: 'Asia 7',
				descripcion:
					'Asia 7 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/asia/7.jpg',
			},
			{
				id: 38,
				nombre: 'Asia 8',
				descripcion:
					'Asia 8 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/asia/8.jpg',
			},
			{
				id: 39,
				nombre: 'Asia 9',
				descripcion:
					'Asia 9 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/asia/9.jpg',
			},
			{
				id: 40,
				nombre: 'Asia 10',
				descripcion:
					'Asia 10 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/asia/10.jpg',
			},
		],
		oceania: [
			{
				id: 41,
				nombre: 'Oceania 1',
				descripcion:
					'Oceania 1 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/oceania/1.jpg',
			},
			{
				id: 42,
				nombre: 'Oceania 2',
				descripcion:
					'Oceania 2 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/oceania/2.jpg',
			},
			{
				id: 43,
				nombre: 'Oceania 3',
				descripcion:
					'Oceania 3 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/oceania/3.jpg',
			},
			{
				id: 44,
				nombre: 'Oceania 4',
				descripcion:
					'Oceania 4 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/oceania/4.jpg',
			},
			{
				id: 45,
				nombre: 'Oceania 5',
				descripcion:
					'Oceania 5 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/oceania/5.jpg',
			},
			{
				id: 46,
				nombre: 'Oceania 6',
				descripcion:
					'Oceania 6 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/oceania/6.jpg',
			},
			{
				id: 47,
				nombre: 'Oceania 7',
				descripcion:
					'Oceania 7 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/oceania/7.jpg',
			},
			{
				id: 48,
				nombre: 'Oceania 8',
				descripcion:
					'Oceania 8 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/oceania/8.jpg',
			},
			{
				id: 49,
				nombre: 'Oceania 9',
				descripcion:
					'Oceania 9 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/oceania/9.jpg',
			},
			{
				id: 50,
				nombre: 'Oceania 10',
				descripcion:
					'Oceania 10 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/oceania/10.jpg',
			},
		],
		antartida: [
			{
				id: 51,
				nombre: 'Antártida 1',
				descripcion:
					'Antártida 1 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/antartida/1.jpg',
			},
			{
				id: 52,
				nombre: 'Antártida 2',
				descripcion:
					'Antártida 2 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/antartida/2.jpg',
			},
			{
				id: 53,
				nombre: 'Antártida 3',
				descripcion:
					'Antártida 3 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/antartida/3.jpg',
			},
			{
				id: 54,
				nombre: 'Antártida 4',
				descripcion:
					'Antártida 4 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/antartida/4.jpg',
			},
			{
				id: 55,
				nombre: 'Antártida 5',
				descripcion:
					'Antártida 5 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/antartida/5.jpg',
			},
			{
				id: 56,
				nombre: 'Antártida 6',
				descripcion:
					'Antártida 6 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/antartida/6.jpg',
			},
			{
				id: 57,
				nombre: 'Antártida 7',
				descripcion:
					'Antártida 7 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/antartida/7.jpg',
			},
			{
				id: 58,
				nombre: 'Antártida 8',
				descripcion:
					'Antártida 8 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/antartida/8.jpg',
			},
			{
				id: 59,
				nombre: 'Antártida 9',
				descripcion:
					'Antártida 9 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus id enim ac diam consectetur vulputate eget in magna. Sed fermentum, sapien nec vulputate bibendum, urna neque eleifend leo, at porta diam risus non ligula. Nulla ac venenatis augue. Morbi lobortis libero sit amet justo cursus, iaculis ultricies sapien lacinia.',
				ruta: './img/antartida/9.jpg',
			},
		],
	},
};

const { fotos } = datos;

var dataCategorias = {
    categorias: [
        { id: 'america', nombre: 'America', numeroFotos: fotos['america'].length, imagenPortada: './img/america.jpg' },
        { id: 'europa', nombre: 'Europa', numeroFotos: fotos['europa'].length, imagenPortada: './img/europa.jpg' },
        { id: 'africa', nombre: 'África', numeroFotos: fotos['africa'].length, imagenPortada: './img/africa.jpg' },
        { id: 'asia', nombre: 'Asia', numeroFotos: fotos['asia'].length, imagenPortada: './img/asia.jpg' },
        { id: 'oceania', nombre: 'Oceania', numeroFotos: fotos['oceania'].length, imagenPortada: './img/oceania.jpg' },
        {
            id: 'antartida',
            nombre: 'Antártida',
            numeroFotos: fotos['antartida'].length,
            imagenPortada: './img/antartida.jpg',
        },
    ],
};

// importamos en "dataCategorias" la informacion 

// crea una variable llamada categorias como el {objeto del mismo nombre} que importaste en dataCategorias que a su vez trajiste de categorias.js
const {categorias} = dataCategorias;

// un div del HTML que sera el contenedor
const contenedorCategorias$1 = document.getElementById('categorias');
// Aqui estamos desglozando el objeto para por decirlo asi convertir cada categoria en un objeto nuevo y acceder a los valores
categorias.forEach((categoria) => {
   const nuevaCategoria = document.createElement('a');
   

   // solo estamos contruyendo el elemento, no lo estamos insertando
   const plantilla = `
<img class="categoria__img" src="${categoria.imagenPortada}" alt="" />
						<div class="categoria__datos">
							<p class="categoria__nombre">${categoria.nombre}</p>
							<p class="categoria__numero-fotos">${categoria.numeroFotos} Fotos</p>
						</div>
                       `;
nuevaCategoria.innerHTML = plantilla;
//agregar atributo clase al elemento nuevaCategoria "elemento <a></a>"
nuevaCategoria.classList.add('categoria');

nuevaCategoria.href= '#';

//dataset sirve para agregar atributos o propiedades personalizadas y especiales
// categoria.id = al valor de la propiedad id del objeto quetrajimos con el forEach
nuevaCategoria.dataset.categoria = categoria.id;


// agregar la categoria para hacerla visible
contenedorCategorias$1.append(nuevaCategoria);

});

// lo cargaremos para despues convertirlo en un array y recorrerlo para buscar la foto a la que debe ponerle el borde blanco (la que seleccione el usuario)

const galeria$5 = document.getElementById('galeria');
const cargarImagen = (id, nombre, ruta, descripcion) => {


 // el atributo .src es la ruta en la que se encuentra la imagen   
galeria$5.querySelector('.galeria__imagen').src = ruta;
galeria$5.querySelector('.galeria__imagen').dataset.IdImagen = id;
galeria$5.querySelector('.galeria__titulo').innerText = nombre;
galeria$5.querySelector('.galeria__descripcion-imagen-activa').innerText = descripcion;

//para obtener de que categoria estamos obteniendo la foto actual
const categoriaActual = galeria$5.dataset.categoria;

// para obtener todas las fotos
const fotos = datos.fotos[categoriaActual];

let indexActual;
fotos.forEach((foto, index) => {
    if (foto.id === id){
        indexActual= index;
    }
});




// marcamos la imagen del carousel como activa.

// el primer if es para averiguar si tenemos slide cuando abrimos la pagina, si esta linea no estuviera no nos arroja ninguna imagen
if(galeria$5.querySelectorAll('.galeria__carousel-slide').length > 0){
    
// Eliminamos la clase active de cualquier slide que tengamos
// para que no se queden sombreados las demas imagenes
galeria$5.querySelector('.galeria__carousel-slide--active').classList.remove('galeria__carousel-slide--active');


    // esta linea es para activar la clase carousel-slide--active que hace que el borde blanco se ponga en la imagen a la que le dimos click
    galeria$5.querySelectorAll('.galeria__carousel-slide')[indexActual].classList.add('galeria__carousel-slide--active');
}



};


const cargarAnteriorSiguiente = (direccion) => {
    // para obtener categoria actual
const categoriaActual = galeria$5.dataset.categoria;

// para obtener las fotos solo de la categoria actual
const fotos = datos.fotos[categoriaActual];
//galeria.document.querySelector('.galeria__imagen');
const idImagenActual = parseInt(galeria$5.querySelector('.galeria__imagen').dataset.IdImagen);

let indexImagenActual;
fotos.forEach((foto, index) =>{
    if(foto.id === idImagenActual){
        indexImagenActual= index;
    }
});



    if (direccion === 'siguiente'){
        // el if ---if(fotos[indexImagenActual +1]){--- es para que el codigo no se rompa al llegar a la ultima foto
        if(fotos[indexImagenActual +1]){
// destructuramos la foto para cargar la funcion de cargar imagen
     const {id, nombre, ruta, descripcion} = fotos[indexImagenActual + 1];
cargarImagen(id, nombre, ruta, descripcion);
        }

    } else if (direccion === 'anterior'){
        if(fotos[indexImagenActual -1]){
const {id, nombre, ruta, descripcion} = fotos[indexImagenActual - 1];
cargarImagen(id, nombre, ruta, descripcion);
    }
}};

// importamos la informacion de las fotos para acceder a ellas 

//Traer el contendor para agregarle un evento
const contenedorCategorias = document.getElementById('categorias');
const galeria$4 = document.getElementById('galeria');
contenedorCategorias.addEventListener('click', (e)=>{
e.preventDefault();

//averiguar en que categoria se dio el click


// closest nos permite buscar elementos de abajo hacia arriba
// por ello si damamos click en algun valor que no sea etiqueta tipo a nos devuelve un null
//console.log(e.target.closest('a'))

// Acceder a la galeria

if (e.target.closest('a')){
    // accediendo a la galeria se le va a agregar una clase que es galeria--active que previamente fue programada en css que si la tenemos activa se mostrara la galeria
    galeria$4.classList.add('galeria--active');

// para quitar el scroll cuando se muestra la galeria
// Por eso va dentro del if
    document.body.style.overflow = 'hidden';



// Sirve para saber a que categoria le dimos click
const categoriaActiva = e.target.closest('a').dataset.categoria;

//
galeria$4.dataset.categoria= categoriaActiva;



//dataFotos es la variable creada a partir de importar el archivo fotos
// el .fotos es para acceder al objeto que esta dentro del archivo
const fotos = datos.fotos[categoriaActiva];

// Accedemos al carrusel (es el paso 1 para reiniciarlo tras abrir y cerrar la galeria y cambiar de categoria sin que se carguen las imagenes más de una vez)
const carrusel = document.querySelector('.galeria__carousel-slides'); 


// Agregar la primera foto como principal
// primero destructuramos el objeto de fotos
const {id, nombre, ruta, descripcion} = fotos[0];
// importada del archivo cargar imagen.js
// al estar en el if que encuentra el elemento 'a' mas cercano del click por eso sabe de que categoria queremos ver las imagenes
    cargarImagen(id, nombre, ruta, descripcion);



// Eliminamos todo el contenido para que quede limpio por cada vez que cerramos la galeria
carrusel.innerHTML = '';

//agregaremos las fotos con un forEach
//foto es commo lo llamaresmo tras cada iteracion
 fotos.forEach((foto) => {

// la variable va a llevar el codigo html de cada foto
    const slide = `
    <a href="#" class="galeria__carousel-slide">
	<img class="galeria__carousel-image" src="${foto.ruta}" data-id="${foto.id}" alt="" />
								</a>
                                `;
// accedemos al carrusel para tener un espacio para pegar las fotos
// el += sirve para decir: si ya tiene un slide agregale uno mas o si no tiene agregaselo aun asi
galeria$4.querySelector('.galeria__carousel-slides').innerHTML += slide;




 });

//agregar borde blanco a la primera foro
galeria$4.querySelector('.galeria__carousel-slide').classList.add('galeria__carousel-slide--active');

}
 



});

const galeria$3 = document.getElementById('galeria');
const cerrarGaleria = () =>{
    // remover una clase para que se cierre el contenedor de galeria
galeria$3.classList.remove('galeria--active');

// agregar nuevamente el scroll cuando se cierra la galeria
    document.body.style.overflow = 'visible';
};

// aqui tendremos la funcionalidad de un click sobre un slide


const galeria$2 =  document.getElementById('galeria');

// slideClick la usamos en eventoGaleria y ahi tenemos toda esta funcion
const slideClick = (e) =>{
    
// Declaramos estas variables como let porque las usaremos en el forEach de abajo y sera las que usaremos para obtener la propia información tras cada iteración
    let ruta, nombre, descripcion;
    

// Como este es el valor que vamos a comparar con el id del forEach de abajo tiene que ser un valor de tipo entero para que coincida y se transforma usando (parseInt)   
const id = parseInt(e.target.dataset.id);
const categoriaActiva= galeria$2.dataset.categoria;

//buscar las fotografias

// datos es el archivo completo que importamos desde datos/fotos.js que es la base de datos
// . fotos es el objeto que hay en archivo datos explicado arriba
// [categoriaActiva] es el arreglo que tiene como nombre la categoria activa con la que coincide la busqueda
// El forEach es el recorrido de cada foto (objeto) y la palabra foto sola es el nombre que se le asigna a cada iteración de busqueda
datos.fotos[categoriaActiva].forEach(foto => {

// Si el id de la foto que esta recorriendo el forEach coincide con el id de la linea de código arriba descrita (const id = e.target.dataset.id;) entonces la muestra en consola   
// foto.id (el id que guarda la foto al recorrer el foreach)
// Id solito es el valor que obtuvimos arriba del valor que obtenemos con el click del evento
if (foto.id === id){
    ruta = foto.ruta;
    nombre = foto.nombre;
    descripcion = foto.descripcion;
    
}


});

//console.log(ruta, nombre, descripcion);
// Asi obtuvimos la información de la foto a la que dimos click


// heredar la funcion del archivo cargarImagen para reutilizar el codigo
cargarImagen(id, nombre, ruta, descripcion);

};

//Primero accedemos a la galeria
const galeria$1 = document.getElementById('galeria');


// Funcion que se ejecuta con los slidets (botones de abajo)
const carousel = (direccion) =>{

    // es el objeto que tenemos que pasar en la funcion de IntersectionObserver
    const opciones = {


        // este es el carousel que esta en el HTML (el espacio designado para guardar las imagenes)
root: document.querySelector('.galeria__carousel'),
rootMargin: '0px',

threshold: 0.9
    };

// Observador para el view port
const onbservador = new IntersectionObserver((entradas) =>{

// Filter nos devuelve un arreglo pero recibe un callback
// Esta variable nos sirve para saber cuantos slides tenemos visibles
const slidesVisibles = entradas.filter((entrada) =>{
// hace un tipo de forEach
// Si cada entrada es visible entonces...
    if (entrada.isIntersecting === true){
        return entrada;
    }

});

if (direccion === 'Atras'){
// Primero obtenemos el primer slide visible
const primerSlideVisible = slidesVisibles[0];

// El index del primer elemento
const indexPrimerSlideVisible = entradas.indexOf(primerSlideVisible);


// Condicional para evitar que el código se rompa en caso de no haber más imagenes hacia atras
if (indexPrimerSlideVisible >=1 ){
entradas[indexPrimerSlideVisible-1].target.scrollIntoView({
        behavior: 'smooth',
inline: 'start',
});
}







}else if (direccion === 'Adelante'){
    // primero debemos obtener el ultimo slide visible (como elemento)
    const ultimoSlideVisible = slidesVisibles[slidesVisibles.length -1];
// Ahora obtenemos el index del ultimo slide visible (como index)
const indexUltimoSlideVisible = entradas.indexOf(ultimoSlideVisible);

// Condicional para evitar que el código se rompa en caso de no haber más imagenes
if (entradas.length -1 > indexUltimoSlideVisible){


// entradas representa la información de lo que estamos observando
//indexUltimoSlideVisible +1 representa que del ultimo visible toma la siguiente imagen
//target.scrollIntoView representa que debe hacer un scroll de ese elemento hasta 
entradas[indexUltimoSlideVisible+1].target.scrollIntoView({
    
    // Este objeto de opciones dara las propiedades
    // una propiedad behavior de css que hace el desplazamiento del scroll de manera suave
    behavior: 'smooth',
    // despues indicamos donde vamos a colocar este elemento
inline: 'start',
});

}

}

//... codigo 


// repetimos el codigo indicando que estamos dejando de observar
const slides = galeria$1.querySelectorAll('.galeria__carousel-slide');
slides.forEach((slide) => {
onbservador.unobserve(slide);

}); 



}, opciones);

// accedemos a los elementos que tienen la clase 'galeria__carousel-slide' que serian todas las imagenes del carrousel
// muy importante, le ponemos el punto para referirnos a que estamos buscando una clase
const slides = galeria$1.querySelectorAll('.galeria__carousel-slide');

// con el forEach vamos a recorrer cada slide
slides.forEach((slide) => {

// Llamamos al observador y le pasamos el parametro observe que sera el el que vigile a cada slide
onbservador.observe(slide);

}); 
};

const galeria = document.getElementById('galeria');
galeria.addEventListener('click', (e) =>{

// e.target (sirve para mostrar los detalles del evento al que se hizo el click)
//cosest('button') sirve porque en el mismo boton de cerrar galeria hay una imagen que se obtiene de internet (un svg y path)
// entonces closest busca un elemento "button" de abajo hacia arriba, el elemento padre ignorando otros elementos como lo pueden ser iconos    
const boton = e.target.closest('button');
// en este caso los botones tiene una data especifica y con eso asignaremos sus acciones segun el evento

//condicional para averiguar el data accion del boton (con dataset obtenemos el atributo personalizado de accion)
// se agrega el '?' para evitar el error que surge al dar click en los elementos que no tienen un data-accion
if (boton?.dataset?.accion === 'cerrar-galeria'){
// funcion importada desde galeria/cerrargaleria.js
    cerrarGaleria();
}
// - - - CAROUSEL SLIDE CLICK
// VERIFICAR CUANDO SE DA UN CLICK EN UNA FOTO DEL CAROUSEL

// verificar si tiene un id el dataset, si tiene entonces avanza y si no pues no
if (e.target.dataset.id){
   slideClick(e); 
}

// Boton de siguiente imagen
if (boton?.dataset?.accion === 'siguiente-imagen'){
cargarAnteriorSiguiente('siguiente');
}

// Boton de anterior imagen
if (boton?.dataset?.accion === 'anterior-imagen'){
cargarAnteriorSiguiente('anterior');
}
// CAROUSEL ADELANTE
if (boton?.dataset?.accion === 'siguiente-slide'){
carousel('Adelante');
}

// CAROUSEL ATRAS
if (boton?.dataset?.accion === 'anterior-slide'){
carousel('Atras');
}
});
