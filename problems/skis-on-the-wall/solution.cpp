#include <bits/stdc++.h>
using namespace std;

struct Node {
    int left = 0, right = 0, count = 0;
};

vector<Node> nodes(1);

int add(int old, int low, int high, int place) {
    int node = nodes.size();
    nodes.push_back(nodes[old]);
    nodes[node].count++;
    if (low == high) return node;
    int middle = (low + high) / 2;
    if (place <= middle) {
        int child = add(nodes[old].left, low, middle, place);
        nodes[node].left = child;
    } else {
        int child = add(nodes[old].right, middle + 1, high, place);
        nodes[node].right = child;
    }
    return node;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;
    vector<int> skis(n);
    for (int& length : skis) cin >> length;
    vector<int> lengths = skis;
    sort(lengths.begin(), lengths.end());
    lengths.erase(unique(lengths.begin(), lengths.end()), lengths.end());

    int last = lengths.size() - 1;
    vector<int> versions = {0};
    for (int length : skis) {
        int place = lower_bound(lengths.begin(), lengths.end(), length) - lengths.begin();
        versions.push_back(add(versions.back(), 0, last, place));
    }

    while (q--) {
        int l, r, k;
        cin >> l >> r >> k;
        int from = versions[l - 1], to = versions[r], low = 0, high = last;
        while (low < high) {
            int middle = (low + high) / 2;
            int in_left = nodes[nodes[to].left].count - nodes[nodes[from].left].count;
            if (k <= in_left) {
                from = nodes[from].left;
                to = nodes[to].left;
                high = middle;
            } else {
                k -= in_left;
                from = nodes[from].right;
                to = nodes[to].right;
                low = middle + 1;
            }
        }
        cout << lengths[low] << '\n';
    }
}
