#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string ring, order;
    cin >> ring >> order;
    int n = ring.size(), m = order.size();

    array<int, 26> need{}, piece{};
    for (char bead : order) need[bead - 'a']++;
    for (int i = 0; i < m; i++) piece[ring[i] - 'a']++;

    int pieces = 0;
    for (int start = 0; start < n; start++) {
        if (piece == need) pieces++;
        piece[ring[start] - 'a']--;
        piece[ring[(start + m) % n] - 'a']++;
    }

    cout << pieces << '\n';
}
