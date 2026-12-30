#include <bits/stdc++.h>
using namespace std;

const int most = 1'000'000;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> robots(most + 1), parent(most + 1);
    iota(parent.begin(), parent.end(), 0);
    auto find = [&](int item) {
        while (parent[item] != item) item = parent[item] = parent[parent[item]];
        return item;
    };
    for (int i = 0; i < n; i++) {
        int number;
        cin >> number;
        robots[number]++;
    }

    vector<bool> out(most + 1);
    for (int prime = 2; prime <= most; prime++) {
        if (out[prime]) continue;
        for (int i = prime; i <= most; i += prime) {
            out[i] = true;
            if (robots[i]) parent[find(i)] = find(prime);
        }
    }

    vector<int> sizes(most + 1);
    for (int i = 2; i <= most; i++) sizes[find(i)] += robots[i];
    int groups = robots[1], largest = robots[1] > 0;
    for (int size : sizes) {
        groups += size > 0;
        largest = max(largest, size);
    }
    cout << groups << ' ' << largest << '\n';
}
