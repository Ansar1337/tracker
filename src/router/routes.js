
export default [
    {
        path: '/',
        name: 'Tx List',
        component: () => import('../components/TxListView.vue')
    },
    {
        path: '/:id',
        name: 'Tx Item',
        component: () => import('../components/TxItemView.vue'),
        props: route => ({ id: route.params.id })
    }
];