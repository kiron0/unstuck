#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string scarf;
    int k;
    cin >> scarf >> k;
    vector<array<int, 26>> next(1);
    vector<int> last(k);
    for (int& node : last) {
        string word;
        cin >> word;
        for (char letter : word) {
            int child = next[node][letter - 'a'];
            if (!child) {
                child = next[node][letter - 'a'] = next.size();
                next.push_back({});
            }
            node = child;
        }
    }

    vector<int> link(next.size()), order = {0};
    for (size_t i = 0; i < order.size(); i++) {
        int node = order[i];
        for (int letter = 0; letter < 26; letter++) {
            int& child = next[node][letter];
            int other = node ? next[link[node]][letter] : 0;
            if (child) {
                link[child] = other;
                order.push_back(child);
            } else {
                child = other;
            }
        }
    }

    vector<int> seen(next.size());
    int at = 0;
    for (char letter : scarf) seen[at = next[at][letter - 'a']]++;
    for (size_t i = order.size() - 1; i > 0; i--) seen[link[order[i]]] += seen[order[i]];
    for (int node : last) cout << seen[node] << '\n';
}
