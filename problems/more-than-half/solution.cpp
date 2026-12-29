#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> names(n);
    int leader = 0, lead = 0;
    for (int& name : names) {
        cin >> name;
        if (lead == 0) leader = name;
        lead += name == leader ? 1 : -1;
    }

    int votes = count(names.begin(), names.end(), leader);
    cout << (2 * votes > n ? leader : 0) << '\n';
}
