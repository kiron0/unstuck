#include <bits/stdc++.h>
using namespace std;

struct Place {
    array<int, 26> next{};
    vector<int> top;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<pair<int, string>> things(n);
    for (auto &[sold, name] : things) {
        cin >> name >> sold;
        sold = -sold;
    }
    sort(things.begin(), things.end());
    vector<Place> places(1);
    for (int i = 0; i < n; i++) {
        size_t at = 0;
        for (char letter : things[i].second) {
            int step = letter - 'a';
            if (!places[at].next[step]) {
                places[at].next[step] = int(places.size());
                places.emplace_back();
            }
            at = places[at].next[step];
            if (places[at].top.size() < 3) places[at].top.push_back(i);
        }
    }
    string text;
    while (q--) {
        cin >> text;
        size_t at = 0;
        for (char letter : text) {
            at = places[at].next[letter - 'a'];
            if (!at) break;
        }
        if (!at) {
            cout << "-\n";
            continue;
        }
        const vector<int> &top = places[at].top;
        for (size_t i = 0; i < top.size(); i++) cout << (i ? " " : "") << things[top[i]].second;
        cout << '\n';
    }
}
