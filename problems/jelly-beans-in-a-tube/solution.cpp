#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    string beans;
    cin >> k >> beans;
    vector<pair<char, int>> groups;
    for (char bean : beans) {
        if (groups.empty() || groups.back().first != bean) groups.push_back({bean, 0});
        if (++groups.back().second == k) groups.pop_back();
    }
    string left;
    for (const auto &[bean, count] : groups) left += string(count, bean);
    cout << (left.empty() ? "-" : left) << '\n';
}
