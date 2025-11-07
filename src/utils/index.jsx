export function flattenMenu(menu, parentId = null, level = 1) {
    const result = [];
    for (const item of menu) {
        item.parentId = parentId;
        item.level = level;
        if (item.children) {
            result.push(...flattenMenu(item.children, item.id, level + 1));
        }
        result.push(item);
    }
    return result;
}

export function getCurrentBreadItems(flatMenu, pathname) {
    const breadItems = [];

    let currentItem = flatMenu.find((item) => item.path === pathname);

    if (currentItem) {
        breadItems.unshift({
            title: currentItem.name,
            href: currentItem.path,
        });
    }

    while (currentItem && currentItem.parentId) {
        let parentItem = flatMenu.find(
            (item) => item.id === currentItem.parentId,
        );
        breadItems.unshift({
            title: parentItem.name,
            href: parentItem.path,
        });
        currentItem = parentItem;
    }
    return breadItems;
}
