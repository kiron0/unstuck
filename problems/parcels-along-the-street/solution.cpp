#include <bits/stdc++.h>
using namespace std;

struct Part {
    int done = 0, bag = 0, wishes = 0;
};

Part join(const Part &left, const Part &right) {
    int more = min(left.bag, right.wishes);
    return {left.done + right.done + more, left.bag + right.bag - more, left.wishes + right.wishes - more};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string street;
    cin >> n >> q >> street;
    int size = 1;
    while (size < n) size *= 2;
    vector<Part> tree(2 * size_t(size));
    for (int i = 0; i < n; i++) tree[size + i] = street[i] == 'P' ? Part{0, 1, 0} : Part{0, 0, 1};
    for (int i = size - 1; i > 0; i--) tree[i] = join(tree[2 * i], tree[2 * i + 1]);
    while (q--) {
        int kind, a;
        cin >> kind >> a;
        if (kind == 1) {
            int i = size + a - 1;
            swap(tree[i].bag, tree[i].wishes);
            while (i /= 2) tree[i] = join(tree[2 * i], tree[2 * i + 1]);
            continue;
        }
        int b;
        cin >> b;
        Part left, right;
        for (a += size - 1, b += size; a < b; a /= 2, b /= 2) {
            if (a % 2) left = join(left, tree[a++]);
            if (b % 2) right = join(tree[--b], right);
        }
        cout << join(left, right).done << '\n';
    }
}
