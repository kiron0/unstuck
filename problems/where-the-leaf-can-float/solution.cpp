#include <bits/stdc++.h>
using namespace std;

const int most = 20000;
int n, m;
vector<vector<int>> following;
vector<bitset<most>> sets;
vector<char> known;

void fill_set(int pond) {
    if (known[pond]) return;
    known[pond] = 1;
    sets[pond][pond] = 1;
    for (int lower : following[pond]) {
        fill_set(lower);
        sets[pond] |= sets[lower];
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n >> m;
    following.resize(n);
    sets.resize(n);
    known.resize(n);
    for (int i = 0; i < m; i++) {
        int a, b;
        cin >> a >> b;
        following[a - 1].push_back(b - 1);
    }
    for (int pond = 0; pond < n; pond++) {
        fill_set(pond);
    }
    for (int pond = 0; pond < n; pond++) cout << sets[pond].count() << (pond + 1 < n ? ' ' : '\n');
}
