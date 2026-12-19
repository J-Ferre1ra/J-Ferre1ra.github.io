/* No corporate data is embedded. A separate route is retained for compatibility. */
if (new URLSearchParams(location.search).get('embedded') === '1') document.body.classList.add('embedded');
else if (location.protocol !== 'file:') location.replace('../servicos/#materiais');
