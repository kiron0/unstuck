#include <bits/stdc++.h>
using namespace std;

int main() {
    int count;
    cin >> count;
    set<string> list;
    while (count--) {
        string word;
        cin >> word;
        list.insert(word);
    }
    vector<string> words;
    for (const string &word : list) {
        bool inside = any_of(list.begin(), list.end(), [&](const string &other) {
            return other != word && other.find(word) != string::npos;
        });
        if (!inside) words.push_back(word);
    }
    int n = int(words.size());
    vector<vector<int>> extra(n, vector<int>(n));
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            size_t shared = min(words[i].size(), words[j].size());
            while (words[i].substr(words[i].size() - shared) != words[j].substr(0, shared)) shared--;
            extra[i][j] = int(words[j].size() - shared);
        }
    }
    vector<vector<int>> best(1 << n, vector<int>(n, INT_MAX));
    for (int i = 0; i < n; i++) best[1 << i][i] = int(words[i].size());
    for (int used = 1; used < 1 << n; used++) {
        for (int last = 0; last < n; last++) {
            if (best[used][last] == INT_MAX) continue;
            for (int next = 0; next < n; next++) {
                if (used >> next & 1) continue;
                int &more = best[used | 1 << next][next];
                more = min(more, best[used][last] + extra[last][next]);
            }
        }
    }
    cout << *min_element(best.back().begin(), best.back().end()) << '\n';
}
