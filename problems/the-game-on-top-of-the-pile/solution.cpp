#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> tree(n + q + 1), place(n + 1);
    auto add = [&](int position, int amount) {
        for (int i = position; i <= n + q; i += i & -i) tree[i] += amount;
    };
    for (int game = 1; game <= n; game++) {
        place[game] = q + game;
        add(place[game], 1);
    }
    for (int round = 0; round < q; round++) {
        int game, above = 0;
        cin >> game;
        for (int i = place[game] - 1; i > 0; i -= i & -i) above += tree[i];
        add(place[game], -1);
        place[game] = q - round;
        add(place[game], 1);
        cout << above << (round + 1 < q ? " " : "\n");
    }
}
