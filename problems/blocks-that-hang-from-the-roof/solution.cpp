#include <algorithm>
#include <iostream>
#include <numeric>
#include <string>
#include <vector>
using namespace std;

vector<int> leader, amount;

int find_leader(int place) {
    while (leader[place] != place) place = leader[place] = leader[leader[place]];
    return place;
}

void join(int a, int b) {
    a = find_leader(a);
    b = find_leader(b);
    if (a == b) return;
    if (amount[a] < amount[b]) swap(a, b);
    leader[b] = a;
    amount[a] += amount[b];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int h, w, q;
    cin >> h >> w >> q;
    string solid, line;
    for (int row = 0; row < h; row++) {
        cin >> line;
        solid += line;
    }
    vector<int> hits(q), real(q), fallen(q);
    for (int i = 0; i < q; i++) {
        int row, column;
        cin >> row >> column;
        hits[i] = (row - 1) * w + column - 1;
        real[i] = solid[hits[i]] == '#';
        solid[hits[i]] = '.';
    }
    int roof = h * w;
    leader.resize(roof + 1);
    iota(leader.begin(), leader.end(), 0);
    amount.assign(roof + 1, 1);

    auto hang = [&](int place) {
        int column = place % w;
        if (place < w) join(place, roof);
        else if (solid[place - w] == '#') join(place, place - w);
        if (place + w < roof && solid[place + w] == '#') join(place, place + w);
        if (column > 0 && solid[place - 1] == '#') join(place, place - 1);
        if (column < w - 1 && solid[place + 1] == '#') join(place, place + 1);
    };

    for (int place = 0; place < roof; place++) {
        if (solid[place] == '#') hang(place);
    }
    for (int i = q - 1; i >= 0; i--) {
        if (!real[i]) continue;
        int before = amount[find_leader(roof)];
        solid[hits[i]] = '#';
        hang(hits[i]);
        fallen[i] = max(0, amount[find_leader(roof)] - before - 1);
    }
    for (int count : fallen) cout << count << "\n";
}
