#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    int q;
    cin >> line >> q;
    vector<vector<int>> places(26);
    for (int i = 0; i < int(line.size()); i++) places[line[i] - 'a'].push_back(i + 1);
    while (q--) {
        string word;
        cin >> word;
        int place = 0;
        for (char letter : word) {
            const vector<int> &list = places[letter - 'a'];
            auto next = upper_bound(list.begin(), list.end(), place);
            if (next == list.end()) {
                place = 0;
                break;
            }
            place = *next;
        }
        cout << place << '\n';
    }
}
