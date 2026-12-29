export default [
	/*
		Constructs left unclosed by end-of-input are valid.
	*/
	{
		selector: ':nth-child(3',
		serialize: ':nth-child(3)'
	},
	{
		selector: 'a:is(b:where(c',
		serialize: 'a:is(b:where(c))'
	},
	{
		selector: '[attr=val',
		serialize: '[attr=val]'
	},

	{
		selector: ':is([attr=val',
		serialize: ':is([attr=val])'
	},
	{
		selector: ':is([attr=val)',
		parse: /Unclosed attribute selector/
	},
	{
		selector: ':is(:not([attr))',
		parse: /Unclosed attribute selector/
	},

	/*
		Weird commas
	 */
	{
		selector: ',b',
		parse: /Unexpected token: comma/
	},
	{
		selector: 'a,',
		parse: /Unexpected end of input/
	},
	{
		selector: 'a,    ,b',
		parse: /Unexpected token: comma/
	}
];
