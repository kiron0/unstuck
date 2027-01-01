#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> names(n);
    for (string &name : names) cin >> name;

    vector<array<int, 26>> next(1);
    vector<int> count(1);
    for (const string &name : names) {
        int place = 0;
        for (char letter : name) {
            int way = letter - 'a';
            if (next[place][way] == 0) {
                next[place][way] = static_cast<int>(count.size());
                next.push_back({});
                count.push_back(0);
            }
            place = next[place][way];
            count[place]++;
        }
    }
    for (const string &name : names) {
        int place = 0;
        long long claps = 0;
        for (char letter : name) {
            place = next[place][letter - 'a'];
            claps += count[place];
        }
        cout << claps << '\n';
    }
}
