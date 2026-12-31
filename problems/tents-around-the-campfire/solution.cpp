#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long fire;
    cin >> n >> fire;
    vector<long long> tents(n), order(n);
    for (long long &tent : tents) cin >> tent;
    size_t low = 0, high = tents.size() - 1;
    for (size_t i = tents.size(); i-- > 0;) {
        order[i] = fire - tents[low] > tents[high] - fire ? tents[low++] : tents[high--];
    }
    for (size_t i = 0; i < order.size(); i++) cout << (i ? " " : "") << order[i];
    cout << '\n';
}
