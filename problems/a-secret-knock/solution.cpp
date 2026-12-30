#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string row, sign;
    cin >> row >> sign;
    int n = int(sign.size());
    vector<int> border(n + 1);
    auto follow = [&](int same, char sound) {
        while (same && (same == n || sign[same] != sound)) same = border[same];
        return sign[same] == sound ? same + 1 : 0;
    };
    for (int i = 1; i < n; i++) border[i + 1] = follow(border[i], sign[i]);
    int same = 0, places = 0, chosen = 0, free = 0;
    for (int i = 0; i < int(row.size()); i++) {
        same = follow(same, row[i]);
        if (same < n) continue;
        places++;
        if (i + 1 - n >= free) {
            chosen++;
            free = i + 1;
        }
    }
    cout << places << ' ' << chosen << '\n';
}
