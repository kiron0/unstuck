#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> known(401, vector<int>(401, -1));

int cuts(int a, int b) {
    if (a < b) swap(a, b);
    if (a == b) return 0;
    int &result = known[a][b];
    if (result >= 0) return result;
    int fewest = a * b;
    for (int cut = 1; 2 * cut <= a; cut++) fewest = min(fewest, cuts(cut, b) + cuts(a - cut, b) + 1);
    for (int cut = 1; 2 * cut <= b; cut++) fewest = min(fewest, cuts(a, cut) + cuts(a, b - cut) + 1);
    return result = fewest;
}

int main() {
    int a, b;
    cin >> a >> b;
    cout << cuts(a, b) << '\n';
}
