#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string rule, train;
    int q;
    cin >> rule >> q;
    vector<pair<char, bool>> pieces;
    for (char sign : rule) {
        if (sign == '*') pieces.back().second = true;
        else pieces.push_back({sign, false});
    }
    size_t parts = pieces.size();
    while (q--) {
        cin >> train;
        vector<char> before(parts + 1), now(parts + 1);
        before[0] = 1;
        for (size_t j = 0; j < parts; j++) before[j + 1] = before[j] && pieces[j].second;
        for (char wagon : train) {
            now[0] = 0;
            for (size_t j = 0; j < parts; j++) {
                auto [sign, many] = pieces[j];
                bool same = sign == '.' || sign == wagon;
                if (many) now[j + 1] = now[j] || (same && before[j + 1]);
                else now[j + 1] = same && before[j];
            }
            swap(before, now);
        }
        cout << (before[parts] ? "yes" : "no") << '\n';
    }
}
