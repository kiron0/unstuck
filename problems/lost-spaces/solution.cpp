#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string text, word;
    int n;
    cin >> text >> n;
    vector<array<int, 26>> child(1);
    vector<bool> ends(1);
    while (n--) {
        cin >> word;
        int node = 0;
        for (char letter : word) {
            if (!child[node][letter - 'a']) {
                child[node][letter - 'a'] = child.size();
                child.push_back({});
                ends.push_back(false);
            }
            node = child[node][letter - 'a'];
        }
        ends[node] = true;
    }

    const int none = 1e9;
    int length = text.size();
    vector<int> fewest(length + 1, none), ways(length + 1);
    fewest[length] = 0;
    ways[length] = 1;
    for (int from = length - 1; from >= 0; from--) {
        int node = 0;
        for (int to = from + 1; to <= length; to++) {
            node = child[node][text[to - 1] - 'a'];
            if (!node) break;
            if (!ends[node] || fewest[to] == none) continue;
            int words = fewest[to] + 1;
            if (words < fewest[from]) fewest[from] = words, ways[from] = 0;
            if (words == fewest[from]) ways[from] = (ways[from] + ways[to]) % 1000000007;
        }
    }

    if (fewest[0] == none) cout << "-1\n";
    else cout << fewest[0] << ' ' << ways[0] << '\n';
}
