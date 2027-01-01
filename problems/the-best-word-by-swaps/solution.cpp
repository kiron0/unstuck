#include <bits/stdc++.h>
using namespace std;

vector<int> parent;

int find_top(int place) { return parent[place] == place ? place : parent[place] = find_top(parent[place]); }

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    string word;
    cin >> n >> m >> word;
    parent.resize(n);
    iota(parent.begin(), parent.end(), 0);
    while (m--) {
        int a, b;
        cin >> a >> b;
        a = find_top(a - 1);
        b = find_top(b - 1);
        if (rand() % 2) swap(a, b);
        parent[a] = b;
    }

    vector<array<int, 26>> count(n);
    for (int i = 0; i < n; i++) count[find_top(i)][word[i] - 'a']++;
    vector<int> at(n);
    for (int i = 0; i < n; i++) {
        int group = find_top(i);
        while (count[group][at[group]] == 0) at[group]++;
        count[group][at[group]]--;
        word[i] = static_cast<char>('a' + at[group]);
    }
    cout << word << '\n';
}
